// Latihan Asyncronus JavaScript
// soal 1

// Ambil Data User dari API (GET) dengan Asyncronus
async function getUser () {
    try {

        const data = await fetch('https://jsonplaceholder.typicode.com/users');

        if(!data.ok) {
            throw new Error('Gagal mengambil data');
        }

        const hasil = await data.json();  // ini mengubah string menjadi object 
        hasil.forEach(hasil2 => {
            console.log(hasil2);
        });
    } catch (error) {
        console.log(error.message);
    }
}

getUser();



// soal 2
// Ambil Detail User  dari API (GET) dengan  Asyncronus
async function getUserById(id) {
    try {
        const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        if(!data.ok) {
            throw new Error('User tidak ditemukan');
        }

        const hasil = await data.json();   
        console.log(hasil.name);
        console.log(hasil.email);   
    } catch (error) {
        console.log(error.message);
    }
}

getUserById(2);
