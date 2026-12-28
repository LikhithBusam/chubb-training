
using System.Net;
using System.Net.Http.Json;
using Xunit;

namespace api_practice.Tests
{
    public class EmployeeApiTests
        : IClassFixture<CustomWebApplicationFactory>
    {
        private readonly HttpClient _client;

        public EmployeeApiTests(
            CustomWebApplicationFactory factory)
        {
            _client = factory.CreateClient();
        }

        // Test 1: Get all employees
        [Fact]
        public async Task GetAllEmployees_ReturnsSuccess()
        {
            var response = await _client.GetAsync(
                "/api/Employee");

            var responseBody =
                await response.Content.ReadAsStringAsync();

            Assert.True(
                response.StatusCode == HttpStatusCode.OK,
                $"Expected: 200 OK, Actual: {response.StatusCode}\n" +
                $"Response: {responseBody}");
        }

        // Test 2: Add a new employee
        [Fact]
        public async Task AddEmployee_ReturnsSuccess()
        {
            var employee = new
            {
                name = "Test Employee",
                email = "test@gmail.com",
                phone = "9876543210",
                salary = 50000
            };

            var response = await _client.PostAsJsonAsync(
                "/api/Employee",
                employee);

            var responseBody =
                await response.Content.ReadAsStringAsync();

            Assert.True(
                response.StatusCode == HttpStatusCode.OK,
                $"Expected: 200 OK, Actual: {response.StatusCode}\n" +
                $"Response: {responseBody}");
        }

        // Test 3: Get employee using invalid ID
        [Fact]
        public async Task GetEmployee_InvalidId_ReturnsNotFound()
        {
            var id = Guid.NewGuid();

            var response = await _client.GetAsync(
                $"/api/Employee/{id}");

            var responseBody =
                await response.Content.ReadAsStringAsync();

            Assert.True(
                response.StatusCode == HttpStatusCode.NotFound,
                $"Expected: 404 Not Found, Actual: {response.StatusCode}\n" +
                $"Response: {responseBody}");
        }
    }
}
