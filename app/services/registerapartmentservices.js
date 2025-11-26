const registerApartment = {
  async register(name,apartmentname,email,password,role){
    const res = await fetch("api/register",{
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name,apartmentname, email, password ,role}),
    });
    return res.json();
  }
}

export default registerApartment;

// export registerApartment = {

// }