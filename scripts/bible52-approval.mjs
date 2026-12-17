import {proposeBible52} from './bible52-integration.mjs';

const attribution = /^https:\/\/github\.com\/affluendo1\/FiveDragons\/pull\/\d+#(?:pullrequestreview-|issuecomment-)\d+$/u;

// The publication operator verifies both author identities and the exact
// decision against GitHub before recording this policy. The build validates
// the resulting fail-closed catalogue and permitted-use receipts.
export function approveBible52(policy, proposal = proposeBible52()) {
  const independent = policy?.independentReview;
  const owner = policy?.ownerAuthentication;
  const {catalogueFingerprint, decisions, packet} = proposal;
  if (policy?.mode !== 'bible52' || policy.catalogueFingerprint !== catalogueFingerprint ||
      !independent?.reviewer?.trim() || independent.reviewer.toLowerCase() === 'affluendo1' ||
      independent.catalogueFingerprint !== catalogueFingerprint || owner?.login !== 'affluendo1' ||
      owner.catalogueFingerprint !== catalogueFingerprint || owner.independentReviewUrl !== independent.url ||
      !attribution.test(independent.url) || !attribution.test(owner.url) || independent.url === owner.url ||
      !Array.isArray(policy.authorisations) || policy.authorisations.length !== decisions.length)
    throw Error('Fresh independent Bible 5.2 approval and owner authentication are required');
  const expected = new Map(decisions.map(row => [row.id,row]));
  for (const receipt of policy.authorisations) {
    const row = expected.get(receipt.id);
    if (!row || receipt.rowFingerprint !== row.rowFingerprint || receipt.useFingerprint !== row.useFingerprint ||
        receipt.decision !== 'approved' || receipt.reviewer !== independent.reviewer ||
        receipt.independentReviewUrl !== independent.url)
      throw Error('Invalid Bible 5.2 receipt: ' + receipt.id);
    expected.delete(receipt.id);
  }
  return {...packet, activation:'approved'};
}
