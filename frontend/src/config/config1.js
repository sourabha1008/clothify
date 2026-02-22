const api1 = "http://localhost:5000";  // ✅ no () needed

export const display = async () => {
  let A = await fetch(`${api1}/R`);
  let result = await A.json();
  return result;
};

export const fromdata = async (ins) => {
  let response = await fetch(`${api1}/i`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ins)
  });

  return await response.json();// include HTTP status
};

