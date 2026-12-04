"""Bake the original night panorama into an RGB PNG, using only the standard library.

Run from the project root. The game ships this painting so opening the sky never
requires evaluating noise on the player's main thread or for every video frame.
"""
from math import cos, exp, floor, pi, sin
from pathlib import Path
from struct import pack
from zlib import compress, crc32

WIDTH, HEIGHT = 1536, 640


def smooth(t):
    t = max(0, min(1, t))
    return t*t*(3-2*t)


class Pigment:
    """Periodic value noise, stretched along the direction of a brushstroke."""
    def __init__(self, period, seed):
        self.period = period
        self.grid = []
        for j in range(300):
            row = []
            for i in range(period):
                n = ((i+1)*0x1b873593 ^ (j+seed)*0x85ebca6b) & 0xffffffff
                n = (n ^ (n >> 15))*0xc2b2ae35 & 0xffffffff
                row.append(((n ^ (n >> 13)) & 0xffffffff)/4294967296)
            self.grid.append(row)

    def at(self, u, y):
        x = u*self.period
        i, j = floor(x), floor(y)
        fx, fy = smooth(x-i), smooth(y-j)
        a, b = self.grid[j % 300], self.grid[(j+1) % 300]
        i, k = i % self.period, (i+1) % self.period
        return (a[i]+(a[k]-a[i])*fx)*(1-fy) + (b[i]+(b[k]-b[i])*fx)*fy


def gaussian(distance, width):
    return exp(-(distance/width)**2)


def bake():
    cloud, eddy, fiber = Pigment(18, 33), Pigment(53, 24), Pigment(103, 81)
    dab = Pigment(287, 49)
    paint = bytearray((WIDTH*3+1)*HEIGHT)
    for x in range(WIDTH):
        u, a = x/WIDTH, 2*pi*x/WIDTH
        arch = .34 + .115*sin(a-.67) + .102*sin(2*a+.34)
        warmth = smooth(.53 + .49*sin(4*a+.74) + .12*cos(3*a-.8))
        patch = .60+.40*smooth(.43+.5*sin(3*a-.86))
        for y in range(HEIGHT):
            v = y/(HEIGHT-1)
            coarse = cloud.at(u, v*16)
            curl = eddy.at(u, v*31 + .9*coarse)
            d = v-arch + (coarse-.5)*.079 + (curl-.5)*.040
            # The narrow strokes follow the galactic arc, not the image rows.
            dry = fiber.at(u + .002*curl, (v-arch)*174 + coarse*1.7 + curl*.55 + 120)
            chalk = smooth((.50*curl+.28*coarse+.22*dry-.26)*2)
            veil = gaussian(d,.18)
            corridor = d - .016*sin(7*a + coarse*3) + .011*(dry-.5)
            width = .022 + .021*coarse
            cut = gaussian(corridor,width)
            light_bank = gaussian(corridor+.053,.050) + .65*gaussian(corridor-.078,.050)
            striation = .54 + .46*smooth((dry-.3)*2.5)
            body = light_bank * (.36 + .77*chalk) * striation * patch
            # Wisps scattered beyond the bank connect the large shapes.
            echo = gaussian(corridor-.16,.05)*smooth((curl-.46)*3)*.42
            warm = warmth*gaussian(corridor+.043,.115)
            cool = (1-warmth)*gaussian(corridor-.025,.15)
            ivory = smooth((chalk*.58 + dry*.42 - .56)*3) * body
            speckle = dab.at(u + .001*curl, v*325 + .6*coarse)
            ivory *= .5 + 1.1*speckle
            body *= .61 + .62*speckle
            r = 13 + 11*v + 21*veil + body*(70+67*warm-29*cool) + 34*ivory + 45*echo - 20*cut
            g = 18 + 12*v + 10*veil + body*(49+58*cool+23*warm) + 29*ivory + 30*echo - 14*cut
            b = 39 + 16*v + 27*veil + body*(83+25*cool-6*warm) + 26*ivory + 39*echo - 27*cut
            i = y*(1+WIDTH*3)+1+x*3
            paint[i:i+3] = bytes(max(0,min(255,round(value))) for value in (r,g,b))
    # PNG Sub filtering minimizes the encoded size of long smooth brushstrokes.
    stride = WIDTH*3+1
    for y in range(HEIGHT):
        start = y*stride
        paint[start] = 1
        for i in range(start+stride-1,start+3,-1):
            paint[i] = (paint[i]-paint[i-3]) % 256
    def chunk(tag, data):
        return pack(">I",len(data))+tag+data+pack(">I",crc32(tag+data)&0xffffffff)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR",pack(">IIBBBBB",WIDTH,HEIGHT,8,2,0,0,0))
            + chunk(b"IDAT",compress(paint,9)) + chunk(b"IEND",b""))


if __name__ == "__main__":
    dest = Path(__file__).resolve().parents[1]/"app/art/night-panorama.png"
    dest.write_bytes(bake())
