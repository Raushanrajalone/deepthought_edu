const http = require("http");

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "127.0.0.1",
      port: 3000,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json"
      }
    };
    const req = http.request(options, (res) => {
      let responseData = "";

      res.on("data", (chunk) => {
        responseData += chunk;
      });
      res.on("end", () => {
      let parsedData = null;
      if (responseData) {
        try {
          parsedData = JSON.parse(responseData);
        } catch (parseErr) {
          // If response isn't valid JSON, keep as raw string
          parsedData = responseData;
        }
      }

      resolve({
        status: res.statusCode,
        data: parsedData
      });
    });
    });
    req.on("error", (error) => {
      reject(error);
    });
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}
// Test APIs
async function runTests() {
  try {
    console.log("\n STEP 1 CREATE Event");
    const createRes = await makeRequest("POST", "/api/v3/app/events", {
      name: "AI Workshop",
      tagline: "Learn AI",
      schedule: "2026-01-15",
      description: "Basic AI session",
      category: "tech",
      sub_category: "technology",
      rigor_rank: 5,
      attendees: []
    });
    console.log("Status:", createRes.status);
    console.log("Response:", JSON.stringify(createRes.data, null, 2));
    const eventId = createRes.data.insertedId;
    console.log("\nEvent ID:", eventId);

    console.log("\n STEP 2: GET Event by ID");
    const getRes = await makeRequest("GET", `/api/v3/app/events/${eventId}`);
    console.log("Status:", getRes.status);
    console.log("Response:", JSON.stringify(getRes.data, null, 2));

    console.log("\n STEP 3: GET All Events (with pagination)");
    const listRes = await makeRequest("GET", "/api/v3/app/events?limit=5&page=1");
    console.log("Status:", listRes.status);
    console.log("Response:", JSON.stringify(listRes.data, null, 2));

    console.log("\n STEP 4: UPDATE Event");
    const updateRes = await makeRequest("PUT", `/api/v3/app/events/${eventId}`, {
      name: "Advanced AI Workshop",
      rigor_rank: 8
    });
    console.log("Status:", updateRes.status);
    console.log("Response:", JSON.stringify(updateRes.data, null, 2));
    console.log("\n STEP 5: DELETE Event");
    const deleteRes = await makeRequest("DELETE", `/api/v3/app/events/${eventId}`);
    console.log("Status:", deleteRes.status);
    console.log("Response:", JSON.stringify(deleteRes.data, null, 2));
    console.log("\n All tests completed!");
  } catch (error) {
    console.error("Error:", error.message);
    console.error("Stack:", error.stack);
  }
}
runTests();
