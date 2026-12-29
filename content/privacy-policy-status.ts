// Only set to true after the final policy, service and retention disclosures,
// and consent workflow have been reviewed and approved by the operator.
// A draft must never start analytics even when the environment flag is present.
export const privacyPolicyApproved = false;

// GA-only review is distinct from the approval of inquiry and resource forms.
// Keep false until the GA notice and consent/transmission workflow are approved.
export const analyticsPrivacyApproved = false;
