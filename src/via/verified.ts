/**
 * VIA boards that have been exercised on real hardware through OpenMouse.
 *
 * The VIA driver claims any board exposing the raw-HID collection, so the
 * generic "not tested through OpenMouse" note would otherwise appear on every
 * board, including ones already recorded as verified in `docs/via-support.md`.
 * An exact vendor/product match here removes that note. The `verified` text
 * states what was actually exercised; it is not a claim that every VIA command
 * works on the board.
 */
export interface VerifiedViaBoard {
  name: string;
  vendorId: number;
  productId: number;
  /** What was actually exercised on hardware, stated so readers can judge the evidence. */
  verified: string;
}

export const VERIFIED_VIA_BOARDS: readonly VerifiedViaBoard[] = [
  {
    name: "Anvil Native",
    vendorId: 0x7470,
    productId: 0x0002,
    verified: "identity, layout from its VIA definition, keymap read and write, RGB-matrix controls (brightness, effect, speed, colour), macro write and playback",
  },
  {
    name: "QingLong 4.0",
    vendorId: 0x362d,
    productId: 0x1313,
    verified: "recognised and connected through OpenMouse on Windows 11; owner reports the board works normally; per-command write checks are still being collected",
  },
];

/** Whether an exact VID/PID pair has been exercised through OpenMouse on hardware. */
export function isVerifiedViaBoard(vendorId: number, productId: number): boolean {
  return VERIFIED_VIA_BOARDS.some((board) => board.vendorId === vendorId && board.productId === productId);
}
