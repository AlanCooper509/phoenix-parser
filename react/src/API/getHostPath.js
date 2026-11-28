import url from './url_params.json';

// Where the API is. Locally (http), Express itself on its port. On the live site (https), the page's own
// origin: the load balancer's 443 listener sends /api/... to Express and everything else to the static
// site, so the API works on any network the site loads on (guest Wi-Fi often drops HTTPS on other
// ports). The load balancer's old :3002 listener still serves external callers.
function getHostPath() {
    const protocol = window.location.protocol;
    const hostname = window.location.hostname;
    if (protocol === "http:") {
        return `${protocol}//${hostname}:${url.httpPort}`;
    }
    return `${protocol}//${hostname}`;
}

export default getHostPath;
