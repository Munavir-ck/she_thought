# Favora studio guide

Replace the runtime files under `public/looks/` or update the paths in `src/data/looks.ts`. The six model PNGs are transparent masters. The site uses the matching WebPs. When replacing a master, export a WebP with the same name and update both files. Product images follow `<piece.id>.webp`.

| File | Dimensions | Framing |
| --- | --- | --- |
| Model | 600 × 1200 | Transparent, full body, centered, soles on bottom edge. No baked-in shadow. |
| Product | 400 × 480 | Transparent, centered within 360 × 400. |

Measure the pin from the top left of the full model canvas including padding. Divide the pixel position by 6 for x and by 12 for y. For example (276, 456) becomes `pin: { x: 46, y: 38 }`. The site renders these as percentages.

## Generated assets

The images were created using built-in image generation with transparency enabled. Each prompt produced a single styling plate, with a model and three coordinated products. Sharp packed those cutouts into the individual files. Products and model photos illustrate the first listed color only.

### Shared prompt

Photoreal couture styling plate, square 1536 x 1536 on TRANSPARENT background, one coherent luxury e-commerce lookbook asset with FOUR SEPARATE isolated cutouts, no typography. Strict asymmetric layout: LEFT two thirds: ONE large complete head-to-toe high fashion runway photograph of an elegant 28 year old female fashion model mid stride walking toward camera with poise, tall slender natural proportions, refined editorial expression, arms relaxed. Her body is centered on x=33% of canvas, fills 95% of height, leave tiny margin above head and below heels. RIGHT third: matching unworn items as ghost mannequin premium product packshots, three separate objects in a vertical column center x=83%, each object fits ENTIRELY within its own square cell with generous padding on all sides. Keep a wide transparent vertical gutter at x=66%. The three objects do not touch each other or the model. Soft directional studio lighting from upper left, lifelike detailed face and fingers, tactile fabric, subtle contrast, quiet luxury. No ground, NO floor shadows, no lines or borders, no brands, no text, no props, genuine alpha transparency.

### Look-specific prompt endings

#### ivory

Model styling: Olive skin brunette, dark hair sleek centre part low bun, glancing slightly to her left. Lustrous pearl ivory bias-cut flowing satin slim maxi dress with fine spaghetti straps, draped cowl neck, fitted waist, a hint of movement in hem. Long gold and pearl drop earrings. Carries a small champagne gold gathered metallic leather soft clutch in her hand at her side to viewer's RIGHT. Strappy gold heels. Right column TOP (y=16%): ivory satin maxi dress. MIDDLE (y=50%): pearl drop earrings with gold detail. BOTTOM (y=83%): small champagne metallic gathered clutch.

#### parisian

Model styling: French woman with loose chin length dark brown bob, black slim sunglasses on. Immaculately tailored espresso chocolate long single breasted blazer open over a cream camisole, high waist sand pleated wide leg trousers, pointed chocolate heels. Carries structured dark espresso top handle bag in her hand to viewer's LEFT. Right column TOP (y=16%): dark espresso blazer. MIDDLE (y=50%): wide-leg sand trousers. BOTTOM (y=83%): espresso top handle bag.

#### midnight

Model styling: Beautiful dark skinned Black woman with slicked back hair. Floor length dramatic fitted deep black asymmetric one-shoulder evening dress with a high slit exposing one leg, slim strappy black heeled sandals, gleaming chunky architectural gold cuff on her relaxed wrist towards viewer's right. Right column TOP (y=16%): black one shoulder slit gown. MIDDLE (y=50%): sculptural gold cuff bracelet. BOTTOM (y=83%): black strappy heel.

#### romance

Model styling: Fair skin woman with wavy long chestnut hair, soft gaze. Dusty rose blush chiffon gathered off the shoulder ankle length flowing airy dress with ruffled asymmetrical skirt. delicate pendant necklace and ivory small shoulder bag on shoulder viewer's left. Nude slim heels. Right column TOP (y=16%): blush chiffon dress. MIDDLE (y=50%): fine gold pendant necklace. BOTTOM (y=83%): ivory leather shoulder bag.

#### modern

Model styling: East Asian woman with long black straight hair. Sleek oval black sunglasses, coordinated pale stone sleeveless button front tailored longline waistcoat and matching long column skirt, structured black leather handbag held low to viewer's right, black slingback kitten heels. Right column TOP (y=16%): stone tailored vest and skirt set together. MIDDLE (y=50%): black oval sunglasses. BOTTOM (y=83%): black structured leather handbag.

#### golden

Model styling: Warm tan woman with dark hair swept back, sunlit caramel highlights. Elegant dark champagne bronze-gold lustrous satin floor-skimming halter gown with gathered high neck, open slit at side, gold large sculptural earrings, delicate metallic gold heeled sandals visible. Right column TOP (y=16%): bronze gold satin halter gown. MIDDLE (y=50%): gold sculptural earrings. BOTTOM (y=83%): gold strappy heeled sandal.
