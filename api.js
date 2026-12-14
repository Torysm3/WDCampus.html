
async function getDogFact() {

    const factElement = document.getElementById("fact");

    factElement.textContent = "Loading dog fact...";

    try {

        const response = await fetch(
            "https://dogapi.dog/api/v2/facts?limit=1",
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("API error: " + response.status);
        }

        const result = await response.json();

        console.log(result);

        if (!result.data || result.data.length === 0) {
            throw new Error("No dog facts returned.");
        }

        const fact = result.data[0].attributes.body;

        factElement.textContent = fact;

    } catch (error) {

        console.error("Error:", error);

        factElement.textContent =
            "Could not retrieve a dog fact: " + error.message;

    }
}
