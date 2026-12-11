import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.port, () => {
  process.stdout.write(
    `DDCET GO API server running on http://localhost:${env.port}\n`
  );
});
