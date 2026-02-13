document.addEventListener('DOMContentLoaded', function() {
    const logoutForm = document.getElementById('logout-form');

    if (logoutForm) {
        logoutForm.addEventListener('submit', function(event) {
            event.preventDefault();

            fetch(logoutForm.action, {
                method: 'POST',
                body: new FormData(logoutForm),
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                },
            })
            .then(response => {
                if (response.ok) {
                    alert('Se ha cerrado sesión con éxito');
                    window.location.href = '/';
                } else {
                    alert('Error al cerrar sesión');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error al cerrar sesión');
            });
        });
    }
});
