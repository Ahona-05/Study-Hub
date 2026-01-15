const bcrypt = require('bcryptjs');

// List of users with your email and their hashed passwords from MySQL
const users = [
  { id: 3, hash: "$2b$10$p/tkpDSFgVHW.NgDwsoUF.hVfd60hSZn2SXMgD4u9qnl/XUu2ozXi" },
  { id: 13, hash: "$2b$10$P9niELzISyjeQsiXxb/wC..cotGBHPMwUMzI0FTJDGeKAYcc5D7xm" },
  { id: 14, hash: "$2b$10$.MWnUzM4Zm.eYsTFBdmOTeY/EVoyu/dQYsnVz7B2p91qowyUX0BTK" },
  { id: 15, hash: "$2b$10$P2q6pWr8RGJjn3HvLSUJYulW4a/XAQgg8jYlddsijDM/oFv9GBASC" }
];

// The password you want to test
const passwordToTest = "0011";

(async () => {
  for (let u of users) {
    const match = await bcrypt.compare(passwordToTest, u.hash);
    if (match) console.log("✅ Correct account ID:", u.id);
  }
})();
