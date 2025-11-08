#!/usr/bin/env python3
"""
Background removal script using rembg.
Reads image from stdin and writes PNG with transparent background to stdout.
"""

import sys
from io import BytesIO
from PIL import Image
from rembg import remove

def main():
    # Read image data from stdin
    input_data = sys.stdin.buffer.read()

    # Process with rembg - just remove background
    output_data = remove(input_data)

    # Write to stdout
    sys.stdout.buffer.write(output_data)

if __name__ == "__main__":
    main()
