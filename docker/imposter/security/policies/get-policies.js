var storeSom = stores.open('storeSom');
var deletePolicies = storeSom.load('deletePolicies');

switch (deletePolicies) {
  case false:
    respond()
      .withStatusCode(200)
      .withFile('security/policies/get-policies.json');
    break;
  case true:
    storeSom.save('deletePolicies', false);
    respond()
      .withStatusCode(200)
      .withFile('security/policies/get-policies-after-delete.json');
    break;
  default:
    respond()
      .withStatusCode(200)
      .withFile('security/policies/get-policies.json');
    break;
}
