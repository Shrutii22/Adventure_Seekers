// Connect to the Socket.io server
const socket = io();

// Send notification when the button is clicked
document.getElementById('notifyButton').addEventListener('click', () => {
    const recipient = document.getElementById('recipient').value;
    const message = document.getElementById('message').value;

    // Emit the notification via socket
    socket.emit('send-notification', { recipient, message });

    document.getElementById('status').textContent = 'Notification sent!';
    document.getElementById('recipient').value = '';
    document.getElementById('message').value = '';
});

// Listen for incoming notifications
socket.on('notification', (data) => {
    const notificationsDiv = document.getElementById('notifications');
    const listItem = document.createElement('div');
    listItem.textContent = `New notification for ${data.recipient}: ${data.message}`;
    notificationsDiv.appendChild(listItem);
});
