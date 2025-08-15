from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size):
    # Create image with primary color background
    img = Image.new('RGBA', (size, size), '#224292')
    draw = ImageDraw.Draw(img)
    
    # Draw white text
    text = "RM"
    try:
        # Try to use a better font if available
        font_size = int(size * 0.3)
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        # Fallback to default font
        font = ImageFont.load_default()
    
    # Get text bounding box
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    # Center the text
    position = ((size - text_width) / 2, (size - text_height) / 2)
    draw.text(position, text, fill='white', font=font)
    
    # Save the image
    img.save(f'icon-{size}.png')
    print(f'Created icon-{size}.png')

# Create icons
create_icon(192)
create_icon(512)

# Create favicon
favicon = Image.new('RGBA', (32, 32), '#224292')
draw = ImageDraw.Draw(favicon)
draw.text((8, 8), "R", fill='white')
favicon.save('favicon.ico')
print('Created favicon.ico')
