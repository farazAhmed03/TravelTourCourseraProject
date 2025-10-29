
// City data with timezones
const cityData = {
    'canada': {
        name: 'Toronto, Canada',
        timezone: 'America/Toronto',
        description: 'A diverse and cosmopolitan city, Toronto is known for its iconic CN Tower, cultural events, and diverse neighborhoods.',
        image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800'
    },
    'toronto': {
        name: 'Toronto, Canada',
        timezone: 'America/Toronto',
        description: 'A diverse and cosmopolitan city, Toronto is known for its iconic CN Tower, cultural events, and diverse neighborhoods.',
        image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800'
    },
    'paris': {
        name: 'Paris, France',
        timezone: 'Europe/Paris',
        description: 'The City of Light, famous for the Eiffel Tower, world-class museums, and romantic boulevards.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800'
    },
    'london': {
        name: 'London, United Kingdom',
        timezone: 'Europe/London',
        description: 'A historic city blending royal heritage with modern culture, home to Big Ben and the Thames.',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800'
    },
    'tokyo': {
        name: 'Tokyo, Japan',
        timezone: 'Asia/Tokyo',
        description: 'A bustling metropolis mixing ultramodern skyscrapers with traditional temples and gardens.',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800'
    },
    'dubai': {
        name: 'Dubai, UAE',
        timezone: 'Asia/Dubai',
        description: 'A futuristic city with stunning architecture, luxury shopping, and desert adventures.',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800'
    },
    'new york': {
        name: 'New York, USA',
        timezone: 'America/New_York',
        description: 'The city that never sleeps, home to Times Square, Statue of Liberty, and Central Park.',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800'
    },
    'sydney': {
        name: 'Sydney, Australia',
        timezone: 'Australia/Sydney',
        description: 'A harbor city famous for the Opera House, beautiful beaches, and laid-back lifestyle.',
        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800'
    },
    'karachi': {
        name: 'Karachi, Pakistan',
        timezone: 'Asia/Karachi',
        description: 'A vibrant coastal city known for its diverse culture, bustling markets, and delicious street food.',
        image: 'https://images.unsplash.com/photo-1598300188047-e998d92cd39c?w=800'
    },
    'pakistan': {
        name: 'Karachi, Pakistan',
        timezone: 'Asia/Karachi',
        description: 'A vibrant coastal city known for its diverse culture, bustling markets, and delicious street food.',
        image: 'https://images.unsplash.com/photo-1598300188047-e998d92cd39c?w=800'
    }
};

// Get elements
const searchBtn = document.querySelector('.search-bar button:first-of-type');
const clearBtn = document.querySelector('.search-bar button:last-of-type');
const searchInput = document.querySelector('.search-bar input');
const searchNotification = document.querySelector('.search-notification');
const timeCard = document.getElementById('timeCard');

// Update time function
function updateTime(timezone, cityName) {
    const currentTime = document.getElementById('currentTime');

    function updateClock() {
        const now = new Date();
        const options = {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        };
        const timeString = now.toLocaleTimeString('en-US', options);
        currentTime.textContent = `Current Local Time (${timezone}): ${timeString}`;
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// Display city info
function displayCityInfo(city) {
    const data = cityData[city.toLowerCase()];

    if (data) {
        // Hide notification
        searchNotification.style.display = 'none';

        // Update city card
        document.getElementById('cityName').textContent = data.name;
        document.getElementById('cityDescription').textContent = data.description;
        document.getElementById('cityImage').src = data.image;

        // Show card
        timeCard.style.display = 'block';
        updateTime(data.timezone, data.name);
    } else {
        // Show notification for invalid search
        searchNotification.style.display = 'block';
        searchNotification.textContent = 'City not found! Try: Canada, Toronto, Paris, London, Tokyo, Dubai, New York, Sydney, Karachi';
        timeCard.style.display = 'none';
    }
}

// Search button click
searchBtn.addEventListener('click', () => {
    const searchQuery = searchInput.value.trim();
    if (searchQuery) {
        displayCityInfo(searchQuery);
    } else {
        searchNotification.style.display = 'block';
        searchNotification.textContent = 'Please enter a valid search query';
        timeCard.style.display = 'none';
    }
});

// Enter key press
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchQuery = searchInput.value.trim();
        if (searchQuery) {
            displayCityInfo(searchQuery);
        }
    }
});

// Clear button
clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    timeCard.style.display = 'none';
    searchNotification.style.display = 'block';
    searchNotification.textContent = 'Please enter a valid search query';
});