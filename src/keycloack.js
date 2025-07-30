import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
    url: "https://auth.dev.pradhi.ai",
    realm: "careerzilla",
    clientId: "careerzilla"
});

export default keycloak;