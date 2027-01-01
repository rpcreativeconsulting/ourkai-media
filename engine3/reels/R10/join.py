# Joins clip 2 to clip 1 (v6). join.py <src dir>: m_g1 + m_g2 -> m_g2j
# Clip 2 opens slower and a little darker than clip 1 ends. Four of its first frames are left out so the
# walking speed carries over, and its color starts at clip 1's and eases into its own over two seconds.
import cv2, numpy as np, sys, os
s = sys.argv[1]; R = lambda d, n: cv2.imread(f'{s}/{d}/{n:04d}.jpg').astype('f4')
os.makedirs(s + '/m_g2j', exist_ok=True)
a, b = R('m_g1', 121), R('m_g2', 1)
small = lambda x: cv2.resize(cv2.GaussianBlur(x, (0, 0), 6), (108, 192), interpolation=cv2.INTER_AREA).reshape(-1, 3)
A, B = small(a), small(b)
lut = []  # quantile match, smoothed: a plain curve per channel
q = np.linspace(0, 1, 33)
for c in range(3):
    lut.append(np.interp(np.arange(256), np.r_[0, np.quantile(B[:, c], q), 255], np.r_[0, np.quantile(A[:, c], q), 255]))
    lut[c] = np.convolve(np.pad(lut[c], 12, 'reflect', reflect_type='odd'), np.ones(25) / 25, 'valid') - np.arange(256)
order = [3, 5, 7] + list(range(8, 122))
for i, n in enumerate(order, 1):
    x = R('m_g2', n); k = max(0, 1 - i / 48); k = k * k * (3 - 2 * k)
    for c in range(3):
        x[..., c] += k * np.interp(x[..., c], np.arange(256), lut[c])
    cv2.imwrite(f'{s}/m_g2j/{i:04d}.jpg', np.clip(x + .5, 0, 255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 97])
m = lambda x: np.round(x.mean((0, 1)), 1)
print(len(order), 'join', m(R('m_g1', 119)), m(a), '|', m(R('m_g2j', 1)), m(R('m_g2j', 3)), '| step', [round(float(abs(p - r).mean()), 1) for p, r in ((R('m_g1', 120), a), (a, R('m_g2j', 1)), (R('m_g2j', 1), R('m_g2j', 2)))])
