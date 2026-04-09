const fs = require("fs");
const pngToIco = require("png-to-ico").default;

(async () => {
  const buf = await pngToIco("icon-1024.png");
  fs.writeFileSync("icon.ico", buf);
  console.log("icon.ico created successfully");
})();