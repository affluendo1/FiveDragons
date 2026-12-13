"""Summarise browser comparison traces without treating a reference as ground truth."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
from statistics import median

parser = argparse.ArgumentParser()
parser.add_argument("traces", type=Path, nargs="+")
parser.add_argument("--reference", type=Path)
args = parser.parse_args()
groups = defaultdict(list)
for path in args.traces:
    run = json.loads(path.read_text())
    groups[(Path(run["fixture"]).stem, run["mode"])].append(run)

reference = {}
if args.reference:
    for row in json.loads(args.reference.read_text())["rows"]:
        if row["limit"] != "depth 18":
            continue
        reference[row["ply"]] = row


def stats(values):
    return {"min": min(values), "median": median(values), "max": max(values)} if values else None


for (fixture, mode), runs in sorted(groups.items()):
    depths, searches, cp_differences = [], [], []
    sources, grades, verification = Counter(), Counter(), Counter()
    cp_by_source = defaultdict(list)
    best_agree, best_samples, compared_positions = 0, 0, []
    for run in runs:
        raw = [row for row in run["trace"] if row["kind"] == "search"]
        searches.append(sum(row["source"] == "worker" for row in raw))
        depths.extend(row["lines"][0]["depth"] for row in raw if row.get("lines"))
        verification.update(row["reason"] for row in run["trace"] if row["kind"] == "verification")
        for row in run["trace"]:
            if row["kind"] != "decision":
                continue
            decision = row["decision"]
            played_source = decision.get("comparison", {}).get("playedSource", "unknown")
            sources[played_source] += 1
            grades[decision["label"]] += 1
            ply = decision["index"]
            probe = reference.get(ply) if fixture == "comparative" else None
            if not probe or decision["perspective"] != "mover" or decision["color"] != probe["perspective"]:
                continue
            root = next((item for item in raw if item["ply"] == ply - 1), None)
            if (root is None or root["position"] != probe["fen"] or
                    not probe.get("root") or root.get("root") != probe["root"] or
                    not probe.get("prefix") or root.get("prefix") != probe["prefix"]):
                continue
            played = decision.get("played")
            preferred = decision.get("best")
            exact = next((line for line in probe["compared"]["lines"]
                          if played and line["pv"][0] == played["pv"][0]), None)
            if exact and not any(line.get("bound") or line["score"].get("bound") or line["score"]["type"] != "cp"
                                 for line in (exact, played)):
                difference = abs(exact["score"]["value"] - played["score"]["value"])
                cp_differences.append(difference)
                cp_by_source[played_source].append(difference)
                compared_positions.append(ply)
            if preferred:
                best_samples += 1
                best_agree += int(preferred["pv"][0] == probe["unrestricted"]["lines"][0]["pv"][0])
    print(json.dumps({"fixture": fixture, "mode": mode, "runs": len(runs),
                      "coldMs": stats([run["wallMs"] for run in runs]),
                      "savedMs": stats([run["savedRestore"]["wallMs"] for run in runs if run["savedRestore"]]),
                      "savedSearches": stats([run["savedRestore"]["searches"] for run in runs if run["savedRestore"]]),
                      "warmRawMs": stats([run["warmRaw"]["wallMs"] for run in runs if run.get("warmRaw")]),
                      "warmRawHits": stats([run["warmRaw"]["cacheHits"] for run in runs if run.get("warmRaw")]),
                      "warmRawSearches": stats([run["warmRaw"]["workerSearches"] for run in runs if run.get("warmRaw")]),
                      "workerSearches": stats(searches), "rankOneDepth": stats(depths),
                      "jsHeapBytes": stats([run["jsHeapBytes"] for run in runs if run["jsHeapBytes"] is not None]),
                      "playedSources": sources, "grades": grades, "verificationReasons": verification,
                      "depth18PlayedAbsDifferenceCP": stats(cp_differences),
                      "depth18PlayedAbsDifferenceCPBySource": {source: stats(values) for source, values in cp_by_source.items()},
                      "depth18ComparedPositions": compared_positions,
                      "depth18BestAgreement": {"agreed": best_agree, "compared": best_samples}}))
