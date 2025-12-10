const apiKey = 'AIzaSyBWWBtO7V-4KM6xhstiRY_SJrg8SAjZqDE'

async function main(prompt) {
  const url = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=' + apiKey;

  const instruction = "Reply in short, concise sentences. No unnecessary explanation.";

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {role: "user", parts: [{ text: instruction }] },
        {role: "user", parts: [{ text: prompt }] }
      ],
  }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("Gemini API error:", err);
    return "Sorry, I couldn't get a response.";
  }


  const data = await res.json();
  console.log("Raw Gemini response:", data);

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  console.log("Gemini response:", text);
  return text;
}

export default main;
