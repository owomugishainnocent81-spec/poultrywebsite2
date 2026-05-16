document.addEventListener('DOMContentLoaded', () => {

    const goals = document.getElementById('goals');
    const mission = document.getElementById('mission');
    const vision = document.getElementById('vision');
    const ownership = document.getElementById('ownership');
    const ownershipBtn = document.getElementById('ownershipBtn');

    // Click events - give each box a different background color
    goals.onclick = () => {
        goals.style.backgroundColor = 'red';
        goals.style.transition = '0.3s';
    };

    mission.onclick = () => {
        mission.style.backgroundColor = 'green';
        mission.style.fontSize = '1.1rem'; // increase font size on click
        mission.style.transition = '0.3s';
    };

    vision.onclick = () => {
        vision.style.backgroundColor = '#e8f5e9';
        vision.style.transition = '0.3s';
    };

    // Button click for state of ownership
    ownershipBtn.onclick = () => {
        ownership.style.backgroundColor = '#f3e5f5';
        ownership.style.border = '2px solid #9c27b0';
        ownership.style.transition = '0.3s';
    };

    // Mouseover events - change background on hover
    goals.onmouseover = () => goals.style.backgroundColor = '#f0f8ff';
    goals.onmouseout = () => goals.style.backgroundColor = 'grey';

    mission.onmouseover = () => mission.style.backgroundColor = '#fffde7';
    mission.onmouseout = () => mission.style.backgroundColor = 'tomato';

    vision.onmouseover = () => vision.style.backgroundColor = '#f1f8f4';
    vision.onmouseout = () => vision.style.backgroundColor = 'yellow';
});