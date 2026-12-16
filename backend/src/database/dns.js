import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const originalLookup = dns.lookup;

dns.lookup = function (hostname, options, callback) {
  if (typeof options === "function") {
    callback = options;
    options = {};
  }

  if (!hostname.endsWith(".neon.tech")) {
    return originalLookup(hostname, options, callback);
  }

  dns.resolve4(hostname, (error, addresses) => {
    if (error) return callback(error);

    console.log("Neon DNS resolved:", addresses);

    if (options?.all) {
      return callback(
        null,
        addresses.map(address => ({
          address,
          family: 4
        }))
      );
    }

    callback(null, addresses[0], 4);
  });
};
