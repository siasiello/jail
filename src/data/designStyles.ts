import type { ColorSwatch, DecorSuggestion, DesignStyleId } from '@/types/design';

export interface StylePreset {
  id: DesignStyleId;
  name: string;
  tagline: string;
  description: string;
  palette: ColorSwatch[];
  wallColor: ColorSwatch;
  lightingTips: string[];
  furniture: DecorSuggestion[];
  decor: DecorSuggestion[];
  layoutTips: string[];
}

export const STYLE_PRESETS: Record<DesignStyleId, StylePreset> = {
  modern_minimalist: {
    id: 'modern_minimalist',
    name: 'Modern Minimalist',
    tagline: 'Clean lines, quiet color, and negative space that lets the room breathe.',
    description:
      'Pare the room back to a few well-chosen pieces. Favor low-profile furniture, matte finishes, and a tight neutral palette with one grounding dark accent.',
    palette: [
      { hex: '#EDEAE3', name: 'Warm Fog', role: 'wall' },
      { hex: '#FFFFFF', name: 'Chalk Trim', role: 'trim' },
      { hex: '#2B2A28', name: 'Graphite', role: 'accent' },
      { hex: '#B7AFA1', name: 'Oat', role: 'furniture' },
      { hex: '#8C8578', name: 'Stone Linen', role: 'textile' },
    ],
    wallColor: { hex: '#EDEAE3', name: 'Warm Fog', role: 'wall' },
    lightingTips: [
      'Swap in one architectural floor lamp instead of multiple small lamps.',
      'Use warm 2700K bulbs to keep the neutral palette from feeling cold.',
    ],
    furniture: [
      {
        item: 'Low-profile sofa',
        description: 'A track-arm or armless sofa in a neutral boucle or linen.',
        placement: 'Float it away from the wall to define the seating zone.',
        estimatedCost: 'splurge',
      },
      {
        item: 'Sculptural coffee table',
        description: 'One bold-shaped table in stone, wood, or matte metal as the room\'s focal object.',
        placement: 'Center of the seating arrangement.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Oversized single art print',
        description: 'One large-format abstract or landscape piece, unframed or in a thin black frame.',
        placement: 'Above the sofa, centered.',
        estimatedCost: 'mid',
      },
      {
        item: 'Ceramic vessel trio',
        description: 'Three varying-height matte ceramic vases, unstyled with dried branches.',
        placement: 'Console table or shelf ledge.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Cut visible furniture pieces by at least a third — minimalism reads through restraint, not just color.',
      'Keep cords and clutter fully hidden; nothing undermines this look faster than visual noise.',
    ],
  },
  scandinavian: {
    id: 'scandinavian',
    name: 'Scandinavian',
    tagline: 'Light woods, soft textiles, and airy whites built for cozy daylight.',
    description:
      'Lean into pale wood tones, white or off-white walls, and layered natural textures like wool and boucle to keep the room warm without clutter.',
    palette: [
      { hex: '#F7F4EE', name: 'Nordic White', role: 'wall' },
      { hex: '#E4D9C6', name: 'Birch', role: 'trim' },
      { hex: '#9DB5A6', name: 'Sage Mist', role: 'accent' },
      { hex: '#D8CBB8', name: 'Pale Oak', role: 'furniture' },
      { hex: '#C7B9A4', name: 'Undyed Wool', role: 'textile' },
    ],
    wallColor: { hex: '#F7F4EE', name: 'Nordic White', role: 'wall' },
    lightingTips: [
      'Layer 3 light sources at different heights: floor, table, and a pendant.',
      'Keep window dressings sheer or absent to maximize natural daylight.',
    ],
    furniture: [
      {
        item: 'Light oak media console',
        description: 'Tapered wood legs, simple hardware, clean rectangular lines.',
        placement: 'Against the main viewing wall.',
        estimatedCost: 'mid',
      },
      {
        item: 'Boucle accent chair',
        description: 'Rounded silhouette in cream or oatmeal boucle.',
        placement: 'Angled beside the sofa to open a conversation nook.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Chunky wool throw + knit pillows',
        description: 'Cream and sage textures layered for warmth.',
        placement: 'Draped over the sofa arm.',
        estimatedCost: 'budget',
      },
      {
        item: 'Dried pampas or eucalyptus stems',
        description: 'A tall, loose arrangement in a stoneware vase.',
        placement: 'Floor corner or console.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Leave generous negative space between furniture pieces — this style avoids visual crowding.',
      'Add a jute or wool area rug to anchor the seating zone.',
    ],
  },
  japandi: {
    id: 'japandi',
    name: 'Japandi',
    tagline: 'Japanese restraint meets Scandinavian warmth — low, grounded, and calm.',
    description:
      'Combine low-slung furniture, natural wood and stone, and a muted earthy palette. Every object should feel intentional; nothing decorative without purpose.',
    palette: [
      { hex: '#E9E1D3', name: 'Rice Paper', role: 'wall' },
      { hex: '#3F3A34', name: 'Charred Oak', role: 'accent' },
      { hex: '#A08A6F', name: 'Clay', role: 'furniture' },
      { hex: '#6E7C6A', name: 'Moss', role: 'accent' },
      { hex: '#D2C4AC', name: 'Undyed Linen', role: 'textile' },
    ],
    wallColor: { hex: '#E9E1D3', name: 'Rice Paper', role: 'wall' },
    lightingTips: [
      'Use warm, dim, indirect lighting — paper or linen shades diffuse light beautifully.',
      'Add a low uplight behind a plant to cast soft shadows on the wall.',
    ],
    furniture: [
      {
        item: 'Low platform seating',
        description: 'A low sofa or floor cushions on a natural-fiber rug.',
        placement: 'Grounded in the center of the room, away from walls.',
        estimatedCost: 'mid',
      },
      {
        item: 'Live-edge wood side table',
        description: 'A single organic-shaped wood slab table.',
        placement: 'Beside the main seat.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Single statement plant',
        description: 'A fiddle leaf fig or olive tree in an unglazed clay pot.',
        placement: 'Corner near natural light.',
        estimatedCost: 'budget',
      },
      {
        item: 'Handthrown ceramic bowl set',
        description: 'Imperfect, matte-glazed bowls displayed rather than stored.',
        placement: 'Low table centerpiece.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Keep furniture low to the ground to emphasize horizontal calm.',
      'Choose one asymmetrical focal point rather than symmetrical pairs.',
    ],
  },
  mid_century: {
    id: 'mid_century',
    name: 'Mid-Century Modern',
    tagline: 'Warm walnut, tapered legs, and confident pops of mustard or teal.',
    description:
      'Bring in walnut-toned wood furniture with tapered legs, organic curves, and one or two saturated accent colors against a warm neutral backdrop.',
    palette: [
      { hex: '#E7DCC8', name: 'Almond', role: 'wall' },
      { hex: '#7A4E2D', name: 'Walnut', role: 'furniture' },
      { hex: '#C98A3B', name: 'Mustard', role: 'accent' },
      { hex: '#2F5D62', name: 'Teal', role: 'accent' },
      { hex: '#D8C9A3', name: 'Camel Textile', role: 'textile' },
    ],
    wallColor: { hex: '#E7DCC8', name: 'Almond', role: 'wall' },
    lightingTips: [
      'Add a sputnik or arc floor lamp as a period-accurate lighting statement.',
      'Warm brass or walnut lamp bases reinforce the era without feeling costume-y.',
    ],
    furniture: [
      {
        item: 'Walnut credenza',
        description: 'Long low storage piece with tapered legs and clean hardware.',
        placement: 'Main wall, styled with a few objects on top.',
        estimatedCost: 'splurge',
      },
      {
        item: 'Egg or shell-shaped accent chair',
        description: 'A curved chair in mustard or teal boucle/wool.',
        placement: 'Reading corner near a window.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Graphic throw pillow pair',
        description: 'Geometric mid-century print in mustard and teal.',
        placement: 'Sofa corners.',
        estimatedCost: 'budget',
      },
      {
        item: 'Starburst or sunburst mirror',
        description: 'Brass or wood sunburst wall mirror.',
        placement: 'Above the credenza.',
        estimatedCost: 'mid',
      },
    ],
    layoutTips: [
      'Angle furniture slightly rather than pushing everything flush to the wall.',
      'Limit the accent palette to two saturated colors so it reads intentional, not busy.',
    ],
  },
  industrial: {
    id: 'industrial',
    name: 'Industrial',
    tagline: 'Exposed materials, black metal, and worn leather for a loft-like edge.',
    description:
      'Play up raw textures — brick, concrete, and blackened steel — balanced with warm leather and Edison-bulb lighting so it stays inviting, not cold.',
    palette: [
      { hex: '#D9D2C7', name: 'Concrete Warm', role: 'wall' },
      { hex: '#1F1F1F', name: 'Blackened Steel', role: 'accent' },
      { hex: '#7C4A32', name: 'Cognac Leather', role: 'furniture' },
      { hex: '#8A8580', name: 'Iron Grey', role: 'accent' },
      { hex: '#5C5347', name: 'Waxed Canvas', role: 'textile' },
    ],
    wallColor: { hex: '#D9D2C7', name: 'Concrete Warm', role: 'wall' },
    lightingTips: [
      'Use exposed-bulb or caged fixtures in matte black or bronze.',
      'Add a dimmer — industrial lighting can run harsh at full brightness.',
    ],
    furniture: [
      {
        item: 'Cognac leather sofa',
        description: 'A worn or top-grain leather sofa with visible stitching.',
        placement: 'Anchor wall, paired with a black metal-frame side table.',
        estimatedCost: 'splurge',
      },
      {
        item: 'Reclaimed wood + iron shelving',
        description: 'Open shelving unit mixing raw wood shelves with black pipe frame.',
        placement: 'Feature wall.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Black-and-white photography set',
        description: 'Gallery wall of black-framed monochrome prints.',
        placement: 'Above the sofa or shelving.',
        estimatedCost: 'budget',
      },
      {
        item: 'Vintage industrial crate or trunk',
        description: 'Used as a coffee table or storage accent.',
        placement: 'Center of seating area.',
        estimatedCost: 'mid',
      },
    ],
    layoutTips: [
      'Leave at least one wall surface (brick, concrete, or wood) undecorated to let the material speak.',
      'Mix in warm textiles (wool throw, leather) so the room doesn\'t feel like a warehouse.',
    ],
  },
  bohemian: {
    id: 'bohemian',
    name: 'Bohemian',
    tagline: 'Layered textiles, global pattern, and lush greenery in warm earth tones.',
    description:
      'Layer patterned rugs, mixed textiles, rattan and wood textures, and abundant plants. Curate collected-over-time eclecticism rather than a matched set.',
    palette: [
      { hex: '#E8DCC4', name: 'Sand', role: 'wall' },
      { hex: '#B3542E', name: 'Terracotta', role: 'accent' },
      { hex: '#7C6A46', name: 'Olive Brass', role: 'furniture' },
      { hex: '#5B2F2A', name: 'Rust', role: 'accent' },
      { hex: '#C79A4B', name: 'Mustard Weave', role: 'textile' },
    ],
    wallColor: { hex: '#E8DCC4', name: 'Sand', role: 'wall' },
    lightingTips: [
      'Add a rattan pendant or woven lampshade for warm, dappled light.',
      'String or lantern-style accent lighting adds low-cost bohemian warmth after dark.',
    ],
    furniture: [
      {
        item: 'Rattan lounge chair',
        description: 'Curved natural rattan chair with a floor cushion.',
        placement: 'Reading nook near a window.',
        estimatedCost: 'mid',
      },
      {
        item: 'Layered vintage-style rugs',
        description: 'Two overlapping patterned rugs in warm, related tones.',
        placement: 'Anchoring the seating area.',
        estimatedCost: 'budget',
      },
    ],
    decor: [
      {
        item: 'Macrame wall hanging',
        description: 'Large-scale handwoven fiber art in natural cotton.',
        placement: 'Feature wall behind the sofa.',
        estimatedCost: 'budget',
      },
      {
        item: 'Plant cluster',
        description: 'Mixed-height plants (monstera, snake plant, trailing pothos) in woven baskets.',
        placement: 'Window corner.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Mix patterns confidently but keep them in the same warm color family so it reads curated, not chaotic.',
      'Group collected objects (books, textiles, plants) in odd numbers for a lived-in feel.',
    ],
  },
  coastal: {
    id: 'coastal',
    name: 'Coastal',
    tagline: 'Breezy blues and driftwood tones that borrow light from the sea.',
    description:
      'Keep the palette light and airy with soft blues, sandy neutrals, and natural woven textures that evoke a relaxed seaside feel.',
    palette: [
      { hex: '#F2F1EA', name: 'Sea Salt', role: 'wall' },
      { hex: '#A9C4CE', name: 'Sky Blue', role: 'accent' },
      { hex: '#D9CBB0', name: 'Driftwood', role: 'furniture' },
      { hex: '#5D7B85', name: 'Deep Water', role: 'accent' },
      { hex: '#E4DFCF', name: 'Natural Linen', role: 'textile' },
    ],
    wallColor: { hex: '#F2F1EA', name: 'Sea Salt', role: 'wall' },
    lightingTips: [
      'Maximize sheer window treatments to let natural light flood the room.',
      'Choose woven or rattan light fixtures for texture without visual weight.',
    ],
    furniture: [
      {
        item: 'Slipcovered linen sofa',
        description: 'A relaxed, washable linen sofa in soft white or sand.',
        placement: 'Facing the main window if possible.',
        estimatedCost: 'mid',
      },
      {
        item: 'Woven rattan coffee table',
        description: 'Light wood or rattan table with a glass top option.',
        placement: 'Center of seating area.',
        estimatedCost: 'budget',
      },
    ],
    decor: [
      {
        item: 'Textured jute rug',
        description: 'Natural fiber rug to ground the light palette.',
        placement: 'Under the coffee table.',
        estimatedCost: 'budget',
      },
      {
        item: 'Blue and white ceramics or glass',
        description: 'A few coastal-toned accent objects, not overly literal (skip anchors/shells).',
        placement: 'Shelf or console styling.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Keep window sightlines clear — this style depends on visible daylight and outdoor connection.',
      'Limit blue to accents; let sand and driftwood neutrals carry most of the room.',
    ],
  },
  farmhouse: {
    id: 'farmhouse',
    name: 'Modern Farmhouse',
    tagline: 'Shiplap whites, warm wood, and black metal accents for cozy comfort.',
    description:
      'Balance crisp white walls and trim with warm, weathered wood furniture and black metal fixtures for a comfortable, collected country feel.',
    palette: [
      { hex: '#F5F2EA', name: 'Shiplap White', role: 'wall' },
      { hex: '#5C4A36', name: 'Weathered Oak', role: 'furniture' },
      { hex: '#2B2B2B', name: 'Black Iron', role: 'accent' },
      { hex: '#8A9A87', name: 'Sage', role: 'accent' },
      { hex: '#D6C9AE', name: 'Cream Textile', role: 'textile' },
    ],
    wallColor: { hex: '#F5F2EA', name: 'Shiplap White', role: 'wall' },
    lightingTips: [
      'Black metal cage or lantern-style fixtures reinforce the farmhouse look.',
      'Layer table lamps with linen shades for soft ambient light.',
    ],
    furniture: [
      {
        item: 'Reclaimed wood coffee table',
        description: 'Chunky, weathered wood table with visible grain.',
        placement: 'Center of the seating area.',
        estimatedCost: 'mid',
      },
      {
        item: 'Slipcovered roll-arm sofa',
        description: 'Soft, oversized sofa in a durable cream or oatmeal fabric.',
        placement: 'Main wall.',
        estimatedCost: 'splurge',
      },
    ],
    decor: [
      {
        item: 'Black metal framed mirror',
        description: 'Simple round or arched black-framed mirror.',
        placement: 'Above a console or mantel.',
        estimatedCost: 'budget',
      },
      {
        item: 'Woven baskets for storage',
        description: 'Natural fiber baskets used as both storage and texture.',
        placement: 'Beside the sofa or under console.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Mix a few black metal accents throughout the room so the eye travels naturally.',
      'Favor slightly worn, comfortable pieces over anything too polished.',
    ],
  },
  art_deco: {
    id: 'art_deco',
    name: 'Art Deco',
    tagline: 'Bold geometry, rich jewel tones, and glamorous metallic accents.',
    description:
      'Introduce lacquered or velvet furniture, geometric patterns, and brass or gold accents against a deep, saturated wall color for old-Hollywood glamour.',
    palette: [
      { hex: '#1B2A2E', name: 'Emerald Night', role: 'wall' },
      { hex: '#C9A24B', name: 'Brass Gold', role: 'accent' },
      { hex: '#5B1F2B', name: 'Wine Velvet', role: 'furniture' },
      { hex: '#0D0D0D', name: 'Lacquer Black', role: 'accent' },
      { hex: '#E8DFC8', name: 'Ivory Textile', role: 'textile' },
    ],
    wallColor: { hex: '#1B2A2E', name: 'Emerald Night', role: 'wall' },
    lightingTips: [
      'Use a statement brass chandelier or sconces for dramatic, layered light.',
      'Dim ambient lighting and let metallic accents catch the glow.',
    ],
    furniture: [
      {
        item: 'Velvet channel-tufted sofa',
        description: 'Curved, tufted sofa in emerald or wine velvet.',
        placement: 'Main focal wall.',
        estimatedCost: 'splurge',
      },
      {
        item: 'Brass and glass bar cart',
        description: 'A geometric brass-framed bar or display cart.',
        placement: 'Corner accent.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Geometric mirror or wall art',
        description: 'Sunburst or fan-shaped brass mirror, or bold geometric print.',
        placement: 'Above the sofa or console.',
        estimatedCost: 'mid',
      },
      {
        item: 'Velvet and metallic throw pillows',
        description: 'Jewel-tone velvet pillows with geometric metallic trim.',
        placement: 'Sofa styling.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Commit to one deep, saturated wall color rather than a full palette of dark tones.',
      'Keep metallics consistent (all brass or all chrome) for a cohesive glamorous look.',
    ],
  },
  traditional: {
    id: 'traditional',
    name: 'Classic Traditional',
    tagline: 'Timeless symmetry, rich wood tones, and refined layered textiles.',
    description:
      'Ground the room with symmetry, warm wood furniture, and classic patterns like stripes or florals in a refined, slightly formal palette.',
    palette: [
      { hex: '#EFE8D8', name: 'Cream', role: 'wall' },
      { hex: '#6B4A2E', name: 'Mahogany', role: 'furniture' },
      { hex: '#7A1E1E', name: 'Brick Red', role: 'accent' },
      { hex: '#2E4A3E', name: 'Hunter Green', role: 'accent' },
      { hex: '#D7C9A8', name: 'Silk Textile', role: 'textile' },
    ],
    wallColor: { hex: '#EFE8D8', name: 'Cream', role: 'wall' },
    lightingTips: [
      'Use a symmetrical pair of table lamps flanking the sofa or mantel.',
      'A traditional chandelier or flush mount anchors the room\'s formality.',
    ],
    furniture: [
      {
        item: 'Rolled-arm upholstered sofa',
        description: 'Classic rolled-arm silhouette in a subtle stripe or solid.',
        placement: 'Facing the room\'s focal point (fireplace or TV wall).',
        estimatedCost: 'splurge',
      },
      {
        item: 'Mahogany side tables',
        description: 'A symmetrical pair flanking the sofa.',
        placement: 'Either end of the sofa.',
        estimatedCost: 'mid',
      },
    ],
    decor: [
      {
        item: 'Framed classic art pair',
        description: 'Symmetrical framed botanical or landscape prints.',
        placement: 'Flanking a focal wall feature.',
        estimatedCost: 'budget',
      },
      {
        item: 'Tasseled or fringed throw pillows',
        description: 'Traditional trim details in brick or hunter green.',
        placement: 'Sofa and accent chairs.',
        estimatedCost: 'budget',
      },
    ],
    layoutTips: [
      'Arrange furniture symmetrically around a clear focal point.',
      'Layer window treatments (sheers plus drapery panels) for a finished, formal look.',
    ],
  },
};

export const STYLE_LIST = Object.values(STYLE_PRESETS);
