#!/bin/bash
mkdir -p img
echo "This script downloads recommended Unsplash images. Replace URLs if you prefer other images."
wget -O img/medialuna.jpg "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80"
wget -O img/canelon.jpg "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80"
wget -O img/pan_frances.jpg "https://images.unsplash.com/photo-1548946526-f69e2424cf45?auto=format&fit=crop&w=800&q=80"
wget -O img/pan_integral.jpg "https://images.unsplash.com/photo-1511689660979-712c8a5f4d10?auto=format&fit=crop&w=800&q=80"
echo "Downloaded example images to img/ folder. If wget fails, download manually from Unsplash and save to img/ with the same filenames."
