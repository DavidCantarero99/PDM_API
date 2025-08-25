let users = [];

//Fetch usando axios
axios.get('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    users = response.data;
    displayUsersInGrid(users);

    // Listeners de filtros
    document.getElementById('nameFilter').addEventListener('input', filterUsers);
    document.getElementById('cityFilter').addEventListener('input', filterUsers);
  })
  .catch(error => {
    console.error('Error fetching data:', error);
  });


  //filtros de busqueda
  function filterUsers() {
  const nameValue = document.getElementById('nameFilter').value.toLowerCase();
  const cityValue = document.getElementById('cityFilter').value.toLowerCase();

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(nameValue) &&
    user.address.city.toLowerCase().includes(cityValue)
  );
  displayUsersInGrid(filtered);
}
  
  //Mostrar usuarios
  function displayUsersInGrid(users) {
    const usersGrid = document.getElementById('usersGrid');
    usersGrid.innerHTML = '';

    users.forEach(user => {
    const userCard = document.createElement('div');
    userCard.className = 'bg-white rounded-lg shadow-md p-4 m-2 hover:shadow-lg transition-shadow duration-300';
    userCard.innerHTML = `
      <h3 class="text-xl font-semibold text-gray-800 mb-2">${user.name}</h3>
      <p class="text-gray-600 mb-1">${user.email}</p>
      <p class="text-gray-600 mb-3">${user.address.city}</p>
      
      <button class="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400" 
      onclick='showUserDetails(${JSON.stringify(user)})'>Ver detalles</button>
    `;
    usersGrid.appendChild(userCard);
  });
  }

  // Función para mostrar los detalles del usuario en el modal
  function showUserDetails(user) {
    document.getElementById('modalUserName').innerText = user.name;
    document.getElementById('userDetails').innerHTML = `
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Dirección:</strong> ${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}</p>
      <p><strong>Teléfono:</strong> ${user.phone}</p>
      <p><strong>Empresa:</strong> ${user.company.name}</p>
    `;
    document.getElementById('userDetailModal').classList.remove('hidden');

  }

  // Cerrar el modal al hacer clic en el fondo
  document.getElementById('closeModal').onclick = function() {
  document.getElementById('userDetailModal').classList.add('hidden');
};
document.getElementById('backToList').onclick = function() {
  document.getElementById('userDetailModal').classList.add('hidden');
};
