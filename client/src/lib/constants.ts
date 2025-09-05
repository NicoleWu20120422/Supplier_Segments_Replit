export const QUADRANTS = {
  strategic: {
    label: "Strategic",
    description: "High Impact • High Risk",
    color: "destructive",
    bgClass: "quadrant-strategic",
  },
  leverage: {
    label: "Leverage",
    description: "High Impact • Low Risk",
    color: "primary",
    bgClass: "quadrant-leverage",
  },
  bottleneck: {
    label: "Bottleneck",
    description: "Low Impact • High Risk",
    color: "chart-4",
    bgClass: "quadrant-bottleneck",
  },
  "non-critical": {
    label: "Non-Critical",
    description: "Low Impact • Low Risk",
    color: "muted-foreground",
    bgClass: "quadrant-non-critical",
  },
} as const;

export const RISK_LEVELS = {
  low: { color: "chart-3", label: "Low Risk", className: "risk-low" },
  medium: { color: "chart-4", label: "Medium Risk", className: "risk-medium" },
  high: { color: "destructive", label: "High Risk", className: "risk-high" },
} as const;

export const ALERT_SEVERITIES = {
  low: { color: "muted-foreground", label: "Low" },
  medium: { color: "chart-4", label: "Medium" },
  high: { color: "destructive", label: "High" },
  critical: { color: "destructive", label: "Critical" },
} as const;

export const getRiskLevel = (score: number) => {
  if (score < 4) return "low";
  if (score < 7) return "medium";
  return "high";
};

export const formatCurrency = (amount: string | number) => {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatPercentage = (value: string | number) => {
  const num = typeof value === "string" ? parseFloat(value) : value;
  return `${num.toFixed(1)}%`;
};
