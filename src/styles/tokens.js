export const colors = {
    purple: "#6529DF",
    purpleLight: "#8B5CF6",
    purpleDim: "#3D1A8A",
    purpleAlpha: (a) => `rgba(101, 41, 223, ${a})`,
    bg: "#0A0A0F",
    surface: "#111118",
    surfaceHover: "#1A1A24",
    border: "rgba(101, 41, 223, 0.2)",
    borderHover: "rgba(101, 41, 223, 0.5)",
    borderSubtle: "rgba(255, 255, 255, 0.06)",
    text: "#F0EEF8",
    textMuted: "#8B8AA0",
    textDim: "#4A4960",
    green: "#22D3A0",
    amber: "#F59E0B",
    red: "#EF4444",
    blue: "#3B82F6",
};
export const typography = {
    fontDisplay: "'Syne', sans-serif",
    fontMono: "'Space Mono', monospace",
    fontBody: "'PretendardGOV', 'Pretendard', sans-serif",
};
export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};
export const layout = {
    headerHeight: 56,
    sidebarWidth: 260,
    panelWidth: 300,
};
export const motionTokens = {
    fast: 0.3,
    default: 0.6,
    slow: 1.0,
    easeDefault: "ease-out",
    easeSpring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    staggerDefault: 0.1,
};
