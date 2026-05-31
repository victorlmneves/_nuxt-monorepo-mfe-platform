import("./bootstrap").then(({ mount }) => {
  const el = document.getElementById("mfe-app");

  // Try to get user from shell prop, fallback to localStorage for standalone
  let user = window.__MFE_USER__ || null;
  if (!user) {
    try {
      user = JSON.parse(localStorage.getItem("user") || "null");
    } catch (e) {
      user = null;
    }
  }

  if (!user) {
    window.location.href = "http://localhost:3000/login";
    return;
  }

  if (el) {
    mount(el, {
      user,
      onLogout: () => {
        localStorage.removeItem("user");
        window.location.href = "/login";
      },
    });
  }
});
