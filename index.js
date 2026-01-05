// Blog posts data - This is where all your blog posts are stored
const blogPosts = [
    {
        title: "Eco-friendly Plants",
        category: "Health",
        date: "10th May 2025",
        link: "posts.html",
        image: "https://images.unsplash.com/photo-1750993736951-c60a6f7c0846"
    },

    {
        title: "Our Favorite Reads",
        category: "Books",
        date: "15th May 2025",
        link: "posts.html",
        image: "https://images.unsplash.com/photo-1608099269227-82de5da1e4a8"
    },

    {
        title: "Trying Vegan Recipes",
        category: "Cuisine",
        date: "20th May 2025",
        link: "posts.html",
        image: "https://images.unsplash.com/photo-1624715080044-8d9e1e5aa3b2"
    },

    {
        title: "Top 100 Songs",
        category: "Entertainment",
        date: "25th May 2025",
        link: "posts.html",
        image: "https://images.unsplash.com/photo-1528728935509-22fb14722a30"
    },
    
    {
        title: "Today's Hot Pick - Flashback to the past - Our Covid Season",
        category: "Health",
        date: "1st June 2025",
        link: "posts.html",
        image: "https://images.unsplash.com/photo-1455849318743-b2233052fcff"
    }
];

// Get the search input from the navbar
const searchInput = document.querySelector('input[type="search"]');

// Create a container for the suggestions dropdown
const suggestionsContainer = document.createElement('div');
suggestionsContainer.style.position = 'absolute';
suggestionsContainer.style.backgroundColor = 'white';
suggestionsContainer.style.border = '1px solid #ccc';
suggestionsContainer.style.borderRadius = '5px';
suggestionsContainer.style.maxHeight = '300px';
suggestionsContainer.style.overflowY = 'auto';
suggestionsContainer.style.width = searchInput.offsetWidth + 'px';
suggestionsContainer.style.zIndex = '1000';
suggestionsContainer.style.display = 'none';
suggestionsContainer.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';

// Insert the suggestions container after the input group
const inputGroup = searchInput.closest('.input-group');
inputGroup.parentNode.style.position = 'relative';
inputGroup.parentNode.appendChild(suggestionsContainer);

// Function to show suggestions
function showSuggestions(searchTerm) {
    // Clear previous suggestions
    suggestionsContainer.innerHTML = '';
    
    // If search box is empty, hide suggestions
    if (searchTerm.trim() === '') {
        suggestionsContainer.style.display = 'none';
        return;
    }
    
    // Filter blog posts that match the search term
    const matches = blogPosts.filter(function(post) {
        const titleMatch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
        const categoryMatch = post.category.toLowerCase().includes(searchTerm.toLowerCase());
        return titleMatch || categoryMatch;
    });
    
    // If we found matches, show them
    if (matches.length > 0) {
        matches.forEach(function(post) {
            // Create a suggestion item
            const suggestionItem = document.createElement('div');
            suggestionItem.style.padding = '10px';
            suggestionItem.style.cursor = 'pointer';
            suggestionItem.style.borderBottom = '1px solid #f0f0f0';
            suggestionItem.style.transition = 'background-color 0.2s';
            
            // Add the post title
            suggestionItem.innerHTML = `
                <div style="font-weight: 500; color: #333;">${post.title}</div>
                <div style="font-size: 12px; color: #666;">Category: ${post.category}</div>
            `;
            
            // Change background on hover
            suggestionItem.addEventListener('mouseenter', function() {
                suggestionItem.style.backgroundColor = '#f8f9fa';
            });
            
            suggestionItem.addEventListener('mouseleave', function() {
                suggestionItem.style.backgroundColor = 'white';
            });
            
            // When clicked, go to the page
            suggestionItem.addEventListener('click', function() {
                window.location.href = post.link;
            });
            
            // Add the suggestion to the container
            suggestionsContainer.appendChild(suggestionItem);
        });
        
        // Show the suggestions container
        suggestionsContainer.style.display = 'block';
    } else {
        // No matches found
        suggestionsContainer.style.display = 'none';
    }
}

// Listen for when user types in the search box
searchInput.addEventListener('input', function() {
    const searchTerm = searchInput.value;
    showSuggestions(searchTerm);
});

// Hide suggestions when clicking outside
document.addEventListener('click', function(event) {
    // Check if the click was outside the search input and suggestions
    if (!searchInput.contains(event.target) && !suggestionsContainer.contains(event.target)) {
        suggestionsContainer.style.display = 'none';
    }
});

// Show suggestions when clicking on the search input
searchInput.addEventListener('focus', function() {
    if (searchInput.value.trim() !== '') {
        showSuggestions(searchInput.value);
    }
});

// Handle form submission (when pressing Enter or clicking search button)
const searchForm = document.querySelector('form[role="search"]');
searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        alert('Please enter something to search for!');
        return;
    }
    
    // Find the first matching post
    const firstMatch = blogPosts.find(function(post) {
        const titleMatch = post.title.toLowerCase().includes(searchTerm);
        const categoryMatch = post.category.toLowerCase().includes(searchTerm);
        return titleMatch || categoryMatch;
    });
    
    // If we found a match, go to that page
    if (firstMatch) {
        window.location.href = firstMatch.link;
    } else {
        alert('No results found for "' + searchTerm + '"');
    }
});