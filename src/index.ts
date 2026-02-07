import config from "./config";
import app from "./server";

const port = config.port;

app.listen(port, () => {
    console.log(`Express is running on port ${port}`);
});