(async () => {
  const run = async (language, code) => {
    const r = await fetch("http://localhost:5000/api/run-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, code }),
    });
    const j = await r.json();
    console.log(language, "status=", r.status, "success=", j.success, "message=", j.message, "error=", j.error, "output=", j.output);
  };

  await run("javascript", "console.log('ok-js')");
  await run("python", "print('ok-py')");
})();
