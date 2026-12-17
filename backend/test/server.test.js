
const request = require("supertest");
const { app } = require("../server");

describe("Student Management API Tests", () => {

    test("Health API should return database unavailable status when not connected", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(503);
        expect(response.body.status).toBe("ERROR");
    });

    test("Should reject student without required fields", async () => {
        const response = await request(app)
            .post("/api/students")
            .send({
                name: "",
                email: "",
                course: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("All fields are required");
    });

    test("Should reject student with missing fields", async () => {
        const response = await request(app)
            .post("/api/students")
            .send({
                name: "Rahul"
            });

        expect(response.statusCode).toBe(400);
    });

});
