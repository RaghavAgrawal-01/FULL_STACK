let rooms = [];

const roomForm = document.getElementById('roomForm');
const roomListContainer = document.getElementById('roomListContainer');
const errorMsg = document.getElementById('errorMsg');

function validateInputs(roomNo, price) {
    errorMsg.textContent = '';
    
    if (!roomNo.trim()) {
        errorMsg.textContent = 'Room number cannot be empty.';
        return false;
    }

    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice) || numericPrice <= 0) {
        errorMsg.textContent = 'Price must be a positive number.';
        return false;
    }

    const isDuplicate = rooms.some(room => room.roomNo === roomNo.trim());
    if (isDuplicate) {
        errorMsg.textContent = `Room number ${roomNo} already exists.`;
        return false;
    }

    return true;
}

function displayRooms() {
    roomListContainer.innerHTML = '';

    if (rooms.length === 0) {
        roomListContainer.innerHTML = '<p>No rooms added yet.</p>';
        return;
    }

    rooms.forEach(room => {
        const card = document.createElement('div');
        card.className = `room-card ${room.status.toLowerCase()}`;
        card.setAttribute('data-roomno', room.roomNo);

        const details = document.createElement('div');
        details.className = 'room-details';
        details.innerHTML = `
            <strong>Room No: ${room.roomNo}</strong>
            <p>Type: ${room.type}</p>
            <p>Price: $${room.price}</p>
            <p>Status: ${room.status}</p>
        `;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteRoom(room.roomNo);

        card.appendChild(details);
        card.appendChild(deleteBtn);
        roomListContainer.appendChild(card);
    });
}

roomForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const roomNo = document.getElementById('roomNo').value.trim();
    const type = document.getElementById('roomType').value;
    const price = document.getElementById('price').value;
    const status = document.getElementById('status').value;
    
    if (!validateInputs(roomNo, price)) {
        return;
    }

    const newRoom = {
        roomNo: roomNo,
        type: type,
        price: parseFloat(price),
        status: status
    };

    rooms.push(newRoom);
    
    displayRooms();

    roomForm.reset();
    document.getElementById('roomType').value = "";
    errorMsg.textContent = '';
});

function deleteRoom(roomNumberToDelete) {
    rooms = rooms.filter(room => room.roomNo !== roomNumberToDelete);
    displayRooms();
}

displayRooms();