import { test } from "@playwright/test";
import { ConfigReader } from "../utils/ReadConfigUtil";

test("Env test", () => {
  // console.log(process.env.URL);

  // console.log(process.env.USERNAME);

  // console.log(process.env.PASSWORD);

  console.log(ConfigReader.url);
  console.log(ConfigReader.user);
  console.log(ConfigReader.password);
});
