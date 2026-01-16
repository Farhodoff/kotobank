import { ImageResponse } from 'next/og'

// Image metadata
export const size = {
    width: 32,
    height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
    return new ImageResponse(
        (
            // ImageResponse JSX element
            <div
                style={{
                    fontSize: 24,
                    background: 'linear-gradient(135deg, #0d0b14 0%, #1a1625 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '20%', // Soft rounded square (squircle-ish)
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Glow effect */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '-50%',
                        width: '200%',
                        height: '200%',
                        background: 'radial-gradient(circle, rgba(255,45,133,0.3) 0%, rgba(0,0,0,0) 70%)',
                        transform: 'translate(10px, 10px)',
                    }}
                />

                {/* Text/Logo */}
                <div
                    style={{
                        background: 'linear-gradient(to bottom right, #ff2d55, #3b82f6)',
                        backgroundClip: 'text',
                        color: 'transparent',
                        fontWeight: 900,
                        fontSize: 22,
                        marginTop: -2,
                        fontFamily: 'sans-serif',
                    }}
                >
                    J
                </div>
            </div>
        ),
        // ImageResponse options
        {
            ...size,
        }
    )
}
