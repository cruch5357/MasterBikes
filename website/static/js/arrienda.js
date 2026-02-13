document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario');
    const inputs = document.querySelectorAll('#formulario input');

    const expresiones = {
        usuario: /^[a-zA-Z0-9\_\-]{4,16}$/, // Letras, números, guion y guion_bajo
        nombre: /^[a-zA-ZÀ-ÿ\s]{3,40}$/, // Letras y espacios, pueden llevar acentos, mínimo 3 caracteres.
        correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        telefono: /^\d{9}$/, // Exactamente 9 números.
        direccion: /^[a-zA-ZÀ-ÿ\s0-9]{1,40}$/, // Letras y espacios, pueden llevar acentos.
        nomTarjeta: /^[a-zA-ZÀ-ÿ\s]{1,40}$/, // Letras y espacios, pueden llevar acentos.
        numeroTarjeta: /^\d{16}$/, // 16 números.
        fechaExpiracion: /^(0[1-9]|1[0-2])\/\d{2}$/, // Formato mm/aa
        codigo: /^\d{3}$/ // 3 números
    };

    const campos = {
        usuario: false,
        nombre: false,
        correo: false,
        telefono: false,
        direccion: false,
        nomTarjeta: false,
        numeroTarjeta: false,
        fechaExpiracion: false,
        codigo: false
    };

    const validarFormulario = (e) => {
        switch (e.target.name) {
            case "usuario":
                validarCampo(expresiones.usuario, e.target, 'usuario');
                break;
            case "nombre":
                validarCampo(expresiones.nombre, e.target, 'nombre');
                break;
            case "correo":
                validarCampo(expresiones.correo, e.target, 'correo');
                break;
            case "telefono":
                validarCampo(expresiones.telefono, e.target, 'telefono');
                break;
            case "direccion":
                validarCampo(expresiones.direccion, e.target, 'direccion');
                break;
            case "nombreTarjeta":
                validarCampo(expresiones.nomTarjeta, e.target, 'nomTarjeta');
                formatNombre(e.target);
                break;
            case "numeroTarjeta":
                validarCampo(expresiones.numeroTarjeta, e.target, 'numeroTarjeta');
                formatCardNumber(e.target);
                break;
            case "expiracion":
                validarCampo(expresiones.fechaExpiracion, e.target, 'fechaExpiracion');
                formatExpiry(e.target);
                break;
            case "cvv":
                validarCampo(expresiones.codigo, e.target, 'codigo');
                formatCVV(e.target);
                break;
        }
    };

    const validarCampo = (expresion, input, campo) => {
        if (expresion.test(input.value.replace(/\s/g, ''))) { // Eliminar espacios en blanco para validaciones de número de tarjeta
            document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-incorrecto');
            document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-correcto');
            document.querySelector(`#grupo__${campo} i`).classList.add('fa-check-circle');
            document.querySelector(`#grupo__${campo} i`).classList.remove('fa-times-circle');
            document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.remove('formulario__input-error-activo');
            campos[campo] = true;
        } else {
            document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-incorrecto');
            document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-correcto');
            document.querySelector(`#grupo__${campo} i`).classList.add('fa-times-circle');
            document.querySelector(`#grupo__${campo} i`).classList.remove('fa-check-circle');
            document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.add('formulario__input-error-activo');
            campos[campo] = false;
        }
    };

    const formatCVV = (input) => {
        input.value = input.value.replace(/\D/g, '').substring(0, 3);
    };

    const formatExpiry = (input) => {
        var formattedValue = input.value.replace(/\D/g, '').substring(0, 4);
        if (formattedValue.length === 4) {
            formattedValue = formattedValue.replace(/^(\d{2})(\d{2})$/, '$1/$2');
        }
        input.value = formattedValue;
    };

    const formatCardNumber = (input) => {
        var inputValue = input.value.replace(/\D/g, '').substring(0, 16);
        var formattedValue = inputValue.replace(/(\d{4})/g, '$1 ').trim();
        input.value = formattedValue;
    };

    const formatNombre = (input) => {
        input.value = input.value.toUpperCase().replace(/[^A-Z\s]/g, '');
    };

    const validarFecha = (input) => {
        if (input.length === 4) {
            input = input.replace(/^(\d{2})(\d{2})$/, '$1/$2');
        }
        var pattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[1-9][0-9])$/;
        if (!pattern.test(input)) {
            return false;
        }
        var parts = input.split('/');
        var month = parseInt(parts[0], 10);
        var year = parseInt(parts[1], 10);
        var currentYearLastTwoDigits = parseInt(String(new Date().getFullYear()).slice(-2));
        return (month >= 1 && month <= 12) && (year >= currentYearLastTwoDigits && year <= 99);
    };

    const validarNombre = (input) => {
        return input.length >= 3;
    };

    inputs.forEach((input) => {
        input.addEventListener('keyup', validarFormulario);
        input.addEventListener('blur', validarFormulario);
    });

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();

        var inputFecha = document.getElementById("expiracion").value;
        var inputCardNumber = document.getElementById("numeroTarjeta").value.replace(/\s/g, ''); // Eliminar espacios para contar solo los dígitos
        var inputCVV = document.getElementById("cvv").value;
        var inputNombreTarjeta = document.getElementById("nombreTarjeta").value;

        const fechaInicio = new Date(document.getElementById('fechaInicio').value);
        const fechaFin = new Date(document.getElementById('fechaFin').value);

        let fechasValidas = true;
        if (fechaInicio && fechaFin && (fechaFin <= fechaInicio)) {
            document.getElementById('error-fecha').style.display = 'block';
            fechasValidas = false;
        } else {
            document.getElementById('error-fecha').style.display = 'none';
        }

        if (!validarFecha(inputFecha)) {
            alert("Por favor, ingrese una fecha de vencimiento válida.");
        } else if (inputCardNumber.length !== 16) {
            alert("Por favor, ingrese un número de tarjeta válido con 16 dígitos.");
        } else if (inputCVV.length !== 3) {
            alert("Por favor, ingrese un CVV válido con 3 dígitos.");
        } else if (!validarNombre(inputNombreTarjeta)) {
            alert("Por favor, ingrese un nombre válido.");
        } else if (campos.usuario && campos.nombre && campos.correo && campos.telefono && campos.direccion && campos.nomTarjeta && campos.numeroTarjeta && campos.fechaExpiracion && campos.codigo && fechasValidas) {
            formulario.reset();

            // Mostrar el modal de éxito
            const modal = document.getElementById('successModal');
            const span = document.getElementsByClassName('close')[0];
            modal.style.display = "flex";

            span.onclick = function () {
                modal.style.display = "none";
            };

            window.onclick = function (event) {
                if (event.target === modal) {
                    modal.style.display = "none";
                }
            };

            

            document.getElementById('formulario__mensaje-exito').classList.add('formulario__mensaje-exito-activo');
            setTimeout(() => {
                document.getElementById('formulario__mensaje-exito').classList.remove('formulario__mensaje-exito-activo');
            }, 3000);

            document.querySelectorAll('.formulario__grupo-correcto').forEach((icono) => {
                icono.classList.remove('formulario__grupo-correcto');
            });

            document.getElementById('error-fecha').style.display = 'none';
            document.getElementById('precioTotal').innerText = '$0';
        } else {
            document.getElementById('formulario__mensaje').classList.add('formulario__mensaje-activo');
            setTimeout(() => {
                document.getElementById('formulario__mensaje').classList.remove('formulario__mensaje-activo');
            }, 5000);
        }
    });

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fechaInicio').setAttribute('min', today);
    document.getElementById('fechaFin').setAttribute('min', today);
});

document.getElementById('fechaInicio').addEventListener('change', function() {
    const fechaInicio = document.getElementById('fechaInicio').value;
    document.getElementById('fechaFin').setAttribute('min', fechaInicio);
    calcularPrecioTotal();
});

document.getElementById('fechaFin').addEventListener('change', function() {
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;

    if (new Date(fechaFin) <= new Date(fechaInicio)) {
        document.getElementById('error-fecha').style.display = 'block';
        document.getElementById('precioTotal').innerText = '$0';
    } else {
        document.getElementById('error-fecha').style.display = 'none';
        calcularPrecioTotal();
    }
});

function calcularPrecioTotal() {
    const fechaInicio = new Date(document.getElementById('fechaInicio').value);
    const fechaFin = new Date(document.getElementById('fechaFin').value);
    const unDia = 24 * 60 * 60 * 1000; // milisegundos en un día
    const diferenciaDias = Math.round((fechaFin - fechaInicio) / unDia); // +1 para incluir el primer día

    if (diferenciaDias > 0) {
        const precioTotal = diferenciaDias * 1990;
        document.getElementById('precioTotal').innerText = '$' + precioTotal;
    } else {
        document.getElementById('precioTotal').innerText = '$0';
    }
}
