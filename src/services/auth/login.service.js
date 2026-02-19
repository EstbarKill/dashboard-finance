const form = document.getElementById("login-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    email: form.email.value,
    password: form.password.value
  };

  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });

  const result = await res.json();

  if(res.ok){
    if(result.role === "seller"){
      window.location.href = "/dashboard"; 
      console.log("Admin logged in");
    } else if(result.role === "buyer"){
      window.location.href = "/shop";
      console.log("Buyer logged in");
    } else if(result.role === "admin"){
      window.location.href = "/dashboard";
      console.log("Admin logged in");
    } else {
      alert("Rol desconocido");
    }    
  }else{
    alert(result.message || "Error al iniciar sesión");
  }
});
