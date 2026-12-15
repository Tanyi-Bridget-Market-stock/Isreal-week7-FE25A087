const request = require("supertest");
const app = require("../src/app");

describe("MarketStock API basics", () => {
  test("GET / returns the welcome message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Welcome to MarketStock API");
  });

  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("unknown route returns a 404 JSON error", async () => {
    const res = await request(app).get("/nope");
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toMatch(/Route not found/);
  });

  test("malformed JSON returns 400, not 500", async () => {
    const res = await request(app)
      .post("/")
      .set("Content-Type", "application/json")
      .send("{bad");
    expect(res.statusCode).toBe(400);
  });
});
