// Esperamos a que la pagina cargue completa pa' no romper nada
document.addEventListener('DOMContentLoaded', () => {
    // Buscamos los elementos del HTML pa' poder usarlos
    const countdownElement = document.getElementById('countdown');
    const statusElement = document.getElementById('status');
    const rocketElement = document.getElementById('rocket');
    const rocketContainer = document.querySelector('.rocket-container');
    const startButton = document.getElementById('start-btn');
    const resetButton = document.getElementById('reset-btn');
    const resultMessage = document.getElementById('result-message');
    const body = document.body;

    let countdownInterval;
    let timer = 4;
    const initialRocketPosition = 'bottom: -150px;';

    // Esta es la funcion empieza el despegue
    const startLaunch = () => {
        // Escondemos el boton de inicio y el de reinicio
        startButton.classList.add('hidden');
        resetButton.classList.add('hidden');
        resultMessage.classList.add('hidden');
        
        // Ponemos el cohete en su lugar
        rocketElement.classList.remove('explosion');
        rocketElement.style.transform = 'translate(-50%, 0) scale(1)';
        rocketContainer.style.bottom = '-150px';
        rocketContainer.style.transition = 'transform 4s linear, bottom 4s linear';

        // Empezamos la cuenta regresiva en 10
        timer = 10;
        countdownElement.textContent = timer;
        statusElement.textContent = 'Iniciando secuencia de despegue...';
        
        // Hacemos que el numero baje cada segundo
        countdownInterval = setInterval(() => {
            timer--;
            countdownElement.textContent = timer;
            
            // Si el numero llega a 5
            if (timer === 5) {
                statusElement.textContent = 'Motores encendidos...';
                // Activamos la clase 'flying' pa' que el cohete suba
                rocketElement.classList.add('flying');
                rocketContainer.style.bottom = '50%';
                // Cambiamos el fondo del cielo al espacio
                body.classList.add('launching');
            // Si el numero llega a 0
            } else if (timer === 0) {
                // Paramos la cuenta
                clearInterval(countdownInterval);
                statusElement.textContent = '¡Despegue exitoso! El cohete ha salido de la atmósfera.';
                countdownElement.textContent = '🛸';
                
                // El cohete sigue subiendo hasta que pire
                rocketContainer.style.bottom = '150vh';
                
                // Esperamos 4 segundos pa' la animacion de la vaina
                setTimeout(() => {
                    endMission();
                }, 4000);
            } else if (timer < 0) {
                clearInterval(countdownInterval);
            }
        }, 1000);
    };

    // Esto pasa cuando el cohete explota
    const endMission = () => {
        // Le ponemos la clase 'explosion' pa' que explote
        rocketElement.classList.add('explosion');
        rocketElement.classList.remove('flying');

        // Mostramos el mensaje de que la vaina salio mal
        resultMessage.classList.remove('hidden');

        // Esperamos 3 segundos pa' reiniciar todo
        setTimeout(() => {
            resetMission();
        }, 3000);
    };

    // Esta funcion es pa' que todo vuelva a su estado original
    const resetMission = () => {
        clearInterval(countdownInterval);
        
        // Escondemos el mensaje de la explosión
        resultMessage.classList.add('hidden');
        
        // Ponemos todo como estaba al principio
        body.classList.remove('launching');
        statusElement.textContent = 'Esperando orden de despegue...';
        countdownElement.textContent = '10';
        rocketElement.classList.remove('flying');
        rocketElement.classList.remove('explosion');
        rocketContainer.style.bottom = '-150px';

        // Mostramos el boton de inicio otra vez
        startButton.classList.remove('hidden');
        resetButton.classList.add('hidden');
    };

    // Ponemos a los botones a funcionar
    startButton.addEventListener('click', startLaunch);
    resetButton.addEventListener('click', resetMission);

});
