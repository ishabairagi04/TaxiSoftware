import os
import requests
from bs4 import BeautifulSoup
import urllib.parse
import time

# Create directory for images
if not os.path.exists('downloaded_images'):
    os.makedirs('downloaded_images')

# Your HTML content
html_content = """
[PASTE YOUR ENTIRE HTML CODE HERE]
"""

# Parse HTML
soup = BeautifulSoup(html_content, 'html.parser')

# Find all image tags
images = soup.find_all('img')

# Extract all image URLs
image_urls = set()
for img in images:
    src = img.get('src')
    if src:
        # Handle relative URLs
        if src.startswith('/'):
            src = 'https://carvaanofficial.com' + src
        elif not src.startswith(('http://', 'https://')):
            src = 'https://carvaanofficial.com/' + src
        image_urls.add(src)

print(f"Found {len(image_urls)} unique images")

# Download images
for i, url in enumerate(image_urls):
    try:
        print(f"Downloading {i+1}/{len(image_urls)}: {url}")
        
        # Get filename from URL
        filename = os.path.basename(urllib.parse.urlparse(url).path)
        if not filename:
            filename = f"image_{i}.webp"
        
        # Download the image
        response = requests.get(url, stream=True)
        response.raise_for_status()
        
        # Save the image
        filepath = os.path.join('downloaded_images', filename)
        with open(filepath, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        
        print(f"Saved: {filename}")
        time.sleep(0.5)  # Be respectful to the server
        
    except Exception as e:
        print(f"Failed to download {url}: {e}")

print("Download completed!")
