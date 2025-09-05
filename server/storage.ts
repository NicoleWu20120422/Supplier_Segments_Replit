import { 
  type Supplier, type InsertSupplier, type UpdateSupplier, type Alert, type InsertAlert,
  type SupplierFinancials, type InsertSupplierFinancials,
  type PerformanceMetrics, type InsertPerformanceMetrics,
  type SlaMetrics, type InsertSlaMetrics,
  type CostAnalysis, type InsertCostAnalysis,
  type RiskPrediction, type InsertRiskPrediction,
  type EnhancedAlert, type InsertEnhancedAlert
} from "@shared/schema";
import { determineSupplierSegment, type SupplierCriteria } from "@shared/scoring";
import { randomUUID } from "crypto";

export interface IStorage {
  // Supplier operations
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: UpdateSupplier): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<boolean>;
  
  // Alert operations
  getAlerts(): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  markAlertAsRead(id: string): Promise<boolean>;
  deleteAlert(id: string): Promise<boolean>;
  
  // Scoring operations
  recalculateAllSegments(): Promise<void>;
  
  // Financial Health Monitoring
  getSupplierFinancials(supplierId: string): Promise<SupplierFinancials[]>;
  createSupplierFinancials(financials: InsertSupplierFinancials): Promise<SupplierFinancials>;
  updateSupplierFinancials(id: string, financials: Partial<InsertSupplierFinancials>): Promise<SupplierFinancials | undefined>;
  
  // Performance Analytics
  getPerformanceMetrics(supplierId: string): Promise<PerformanceMetrics[]>;
  createPerformanceMetrics(metrics: InsertPerformanceMetrics): Promise<PerformanceMetrics>;
  
  // SLA Monitoring
  getSlaMetrics(supplierId: string): Promise<SlaMetrics[]>;
  createSlaMetrics(sla: InsertSlaMetrics): Promise<SlaMetrics>;
  
  // Cost Analysis
  getCostAnalysis(supplierId: string): Promise<CostAnalysis[]>;
  createCostAnalysis(cost: InsertCostAnalysis): Promise<CostAnalysis>;
  
  // Risk Predictions
  getRiskPredictions(supplierId: string): Promise<RiskPrediction[]>;
  createRiskPrediction(prediction: InsertRiskPrediction): Promise<RiskPrediction>;
  
  // Enhanced Alerts
  getEnhancedAlerts(): Promise<EnhancedAlert[]>;
  createEnhancedAlert(alert: InsertEnhancedAlert): Promise<EnhancedAlert>;
}

export class MemStorage implements IStorage {
  private suppliers: Map<string, Supplier>;
  private alerts: Map<string, Alert>;
  private supplierFinancials: Map<string, SupplierFinancials>;
  private performanceMetrics: Map<string, PerformanceMetrics>;
  private slaMetrics: Map<string, SlaMetrics>;
  private costAnalysis: Map<string, CostAnalysis>;
  private riskPredictions: Map<string, RiskPrediction>;
  private enhancedAlerts: Map<string, EnhancedAlert>;

  constructor() {
    this.suppliers = new Map();
    this.alerts = new Map();
    this.supplierFinancials = new Map();
    this.performanceMetrics = new Map();
    this.slaMetrics = new Map();
    this.costAnalysis = new Map();
    this.riskPredictions = new Map();
    this.enhancedAlerts = new Map();
    this.seedInitialData();
  }

  private seedInitialData() {
    // Innovative Partnership
    const innovative1: Supplier = {
      id: randomUUID(),
      name: "TechCorp Solutions",
      category: "Technology Hardware",
      segmentType: "innovative_partnerships" as const,
      annualSpend: "2400000.00",
      riskScore: "9.2",
      performanceScore: "94.20",

      innovationPotential: 9,
      supplierComplexity: "high" as const,
      marketAvailability: "few_alternatives" as const,
      businessCriticality: "strategic" as const,
      relationshipType: "partnership" as const,
      contactInfo: { email: "contact@techcorp.com", phone: "+1-555-0123" },
      tags: ["critical", "technology", "innovation"],
      notes: "Primary technology supplier with high innovation potential and strategic partnership",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Switch Candidate
    const switch1: Supplier = {
      id: randomUUID(),
      name: "Underperform Industries",
      category: "Manufacturing",
      segmentType: "switch_candidates" as const,
      annualSpend: "800000.00",
      riskScore: "8.7",
      performanceScore: "65.50",
      innovationPotential: 2,
      supplierComplexity: "medium" as const,
      marketAvailability: "many_alternatives" as const,
      businessCriticality: "important" as const,
      relationshipType: "transactional" as const,
      contactInfo: { email: "orders@underperform.com", phone: "+1-555-0456" },
      tags: ["underperforming", "replacement-target"],
      notes: "Poor performance metrics, actively seeking replacement",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Trusted Supplier
    const trusted1: Supplier = {
      id: randomUUID(),
      name: "Reliable Materials Inc",
      category: "Raw Materials",
      segmentType: "trusted_suppliers" as const,
      annualSpend: "980000.00",
      riskScore: "3.4",
      performanceScore: "98.40",
      innovationPotential: 4,
      supplierComplexity: "medium" as const,
      marketAvailability: "limited_alternatives" as const,
      businessCriticality: "important" as const,
      relationshipType: "collaborative" as const,
      contactInfo: { email: "sales@reliablematerials.com", phone: "+1-555-0789" },
      tags: ["reliable", "high-performance", "trusted"],
      notes: "Excellent performance with consistent delivery and quality",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Commodity Partnership
    const commodity1: Supplier = {
      id: randomUUID(),
      name: "Bulk Commodities Co",
      category: "Commodities",
      segmentType: "commodity_partnerships" as const,
      annualSpend: "1200000.00",
      riskScore: "2.8",
      performanceScore: "97.10",

      innovationPotential: 3,
      supplierComplexity: "low" as const,
      marketAvailability: "many_alternatives" as const,
      businessCriticality: "routine" as const,
      relationshipType: "transactional" as const,
      contactInfo: { email: "procurement@bulkcommodities.com", phone: "+1-555-0321" },
      tags: ["commodity", "efficient", "standard"],
      notes: "High volume commodity supplier with market-standard pricing",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Proprietary Information
    const proprietary1: Supplier = {
      id: randomUUID(),
      name: "SecureData Systems",
      category: "IT Security",
      segmentType: "proprietary_information" as const,
      annualSpend: "450000.00",
      riskScore: "7.9",
      performanceScore: "92.10",
      innovationPotential: 7,
      supplierComplexity: "high" as const,
      marketAvailability: "few_alternatives" as const,
      businessCriticality: "critical" as const,
      relationshipType: "partnership" as const,
      contactInfo: { email: "info@securedata.com", phone: "+1-555-0654" },
      tags: ["security", "confidential", "specialized"],
      notes: "Handles sensitive data and proprietary information systems",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Supplier Integration
    const integration1: Supplier = {
      id: randomUUID(),
      name: "Integrated Logistics",
      category: "Logistics & Supply Chain",
      segmentType: "supplier_integration" as const,
      annualSpend: "650000.00",
      riskScore: "4.2",
      performanceScore: "95.30",
      innovationPotential: 5,
      supplierComplexity: "high" as const,
      marketAvailability: "limited_alternatives" as const,
      businessCriticality: "critical" as const,
      relationshipType: "integration" as const,
      contactInfo: { email: "operations@integratedlogistics.com", phone: "+1-555-0987" },
      tags: ["integrated", "logistics", "critical-operations"],
      notes: "Deeply integrated into our supply chain operations",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    [innovative1, switch1, trusted1, commodity1, proprietary1, integration1].forEach(supplier => {
      this.suppliers.set(supplier.id, supplier);
    });

    // Auto-recalculate segments using the new scoring algorithm
    this.recalculateAllSegments();

    // Seed alerts
    const alert1: Alert = {
      id: randomUUID(),
      supplierId: innovative1.id,
      type: "risk" as const,
      severity: "high" as const,
      title: "Elevated Risk Score",
      description: "TechCorp Solutions risk score has increased to 9.2 due to supply chain disruptions",
      isRead: 0,
      createdAt: new Date(),
    };

    const alert2: Alert = {
      id: randomUUID(),
      supplierId: switch1.id,
      type: "performance" as const,
      severity: "critical" as const,
      title: "Performance Degradation",
      description: "Underperform Industries showing significant performance decline - replacement recommended",
      isRead: 0,
      createdAt: new Date(),
    };

    [alert1, alert2].forEach(alert => {
      this.alerts.set(alert.id, alert);
    });

    // Seed financial health data
    const financial1: SupplierFinancials = {
      id: randomUUID(),
      supplierId: innovative1.id,
      creditRating: "BBB" as const,
      creditScore: 720,
      bankruptcyRisk: "2.3",
      financialStability: "good" as const,
      revenue: "125000000.00",
      profitMargin: "8.5",
      debtToEquity: "0.65",
      liquidityRatio: "1.4",
      dataSource: "Dun & Bradstreet",
      lastUpdated: new Date(),
      createdAt: new Date(),
    } as SupplierFinancials;

    const financial2: SupplierFinancials = {
      id: randomUUID(),
      supplierId: switch1.id,
      creditRating: "B" as const,
      creditScore: 580,
      bankruptcyRisk: "15.7",
      financialStability: "poor" as const,
      revenue: "45000000.00",
      profitMargin: "2.1",
      debtToEquity: "2.3",
      liquidityRatio: "0.8",
      dataSource: "Internal Assessment",
      lastUpdated: new Date(),
      createdAt: new Date(),
    } as SupplierFinancials;

    [financial1, financial2].forEach(financial => {
      this.supplierFinancials.set(financial.id, financial);
    });

    // Seed performance metrics
    const performance1: PerformanceMetrics = {
      id: randomUUID(),
      supplierId: innovative1.id,
      metricType: "delivery" as const,
      value: "94.2",
      target: "95.0",
      benchmark: "92.5",
      trend: "improving" as const,
      period: "2024-Q1",
      notes: "Strong delivery performance with consistent improvement",
      createdAt: new Date(),
    } as PerformanceMetrics;

    const performance2: PerformanceMetrics = {
      id: randomUUID(),
      supplierId: switch1.id,
      metricType: "quality" as const,
      value: "78.5",
      target: "95.0",
      benchmark: "92.0",
      trend: "declining" as const,
      period: "2024-Q1",
      notes: "Quality issues requiring immediate attention",
      createdAt: new Date(),
    } as PerformanceMetrics;

    [performance1, performance2].forEach(perf => {
      this.performanceMetrics.set(perf.id, perf);
    });

    // Seed SLA metrics
    const sla1: SlaMetrics = {
      id: randomUUID(),
      supplierId: innovative1.id,
      slaType: "delivery_time" as const,
      target: "7.0",
      actual: "6.8",
      achievement: "97.1",
      status: "met" as const,
      penaltyApplied: false,
      penaltyAmount: "0.00",
      period: "2024-03",
      createdAt: new Date(),
    } as SlaMetrics;

    const sla2: SlaMetrics = {
      id: randomUUID(),
      supplierId: switch1.id,
      slaType: "quality_rate" as const,
      target: "98.0",
      actual: "89.5",
      achievement: "91.3",
      status: "missed" as const,
      penaltyApplied: true,
      penaltyAmount: "25000.00",
      period: "2024-03",
      createdAt: new Date(),
    } as SlaMetrics;

    [sla1, sla2].forEach(sla => {
      this.slaMetrics.set(sla.id, sla);
    });

    // Seed risk predictions
    const risk1: RiskPrediction = {
      id: randomUUID(),
      supplierId: innovative1.id,
      riskType: "financial" as const,
      currentRiskScore: "9.2",
      predictedRiskScore: "7.8",
      confidence: "0.85",
      timeHorizon: 90,
      riskFactors: ["Supply chain disruption", "Geopolitical tensions"],
      recommendedActions: ["Diversify suppliers", "Increase inventory buffer"],
      alertThreshold: "8.5",
      modelVersion: "v2.1",
      createdAt: new Date(),
    } as RiskPrediction;

    const risk2: RiskPrediction = {
      id: randomUUID(),
      supplierId: switch1.id,
      riskType: "operational" as const,
      currentRiskScore: "8.7",
      predictedRiskScore: "9.5",
      confidence: "0.92",
      timeHorizon: 30,
      riskFactors: ["Poor performance trend", "Quality issues", "Financial instability"],
      recommendedActions: ["Immediate replacement", "Emergency backup activation"],
      alertThreshold: "8.0",
      modelVersion: "v2.1",
      createdAt: new Date(),
    } as RiskPrediction;

    [risk1, risk2].forEach(risk => {
      this.riskPredictions.set(risk.id, risk);
    });

    // Seed enhanced alerts
    const enhancedAlert1: EnhancedAlert = {
      id: randomUUID(),
      supplierId: innovative1.id,
      category: "financial" as const,
      subcategory: "Credit Rating Downgrade",
      severity: "medium" as const,
      title: "Credit Rating Under Review",
      description: "TechCorp Solutions credit rating is under review by Moody's due to industry volatility",
      source: "integration" as const,
      confidence: "0.78",
      impact: "medium" as const,
      urgency: "low" as const,
      escalationLevel: 0,
      relatedAlerts: [],
      actionItems: ["Monitor rating updates", "Prepare contingency plans"],
      isRead: false,
      isResolved: false,
      createdAt: new Date(),
    } as EnhancedAlert;

    const enhancedAlert2: EnhancedAlert = {
      id: randomUUID(),
      supplierId: switch1.id,
      category: "predictive" as const,
      subcategory: "Performance Degradation",
      severity: "critical" as const,
      title: "Predicted Performance Decline",
      description: "ML model predicts significant performance degradation within 30 days based on current trends",
      source: "ml_model" as const,
      confidence: "0.92",
      impact: "high" as const,
      urgency: "high" as const,
      escalationLevel: 1,
      relatedAlerts: [],
      actionItems: ["Initiate supplier replacement process", "Activate backup suppliers"],
      isRead: false,
      isResolved: false,
      createdAt: new Date(),
    } as EnhancedAlert;

    [enhancedAlert1, enhancedAlert2].forEach(alert => {
      this.enhancedAlerts.set(alert.id, alert);
    });
  }

  async getSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values());
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    // Calculate segment type automatically using scoring algorithm
    const criteria: SupplierCriteria = {
      riskScore: parseFloat(insertSupplier.riskScore),
      performanceScore: parseFloat(insertSupplier.performanceScore),
      innovationPotential: insertSupplier.innovationPotential,
      supplierComplexity: insertSupplier.supplierComplexity as "low" | "medium" | "high",
      marketAvailability: insertSupplier.marketAvailability as "many_alternatives" | "limited_alternatives" | "few_alternatives" | "monopolistic",
      businessCriticality: insertSupplier.businessCriticality as "routine" | "important" | "critical" | "strategic",
      relationshipType: insertSupplier.relationshipType as "transactional" | "collaborative" | "partnership" | "integration",
    };

    const segmentType = determineSupplierSegment(criteria);

    const id = randomUUID();
    const supplier: Supplier = {
      ...insertSupplier,
      segmentType,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Supplier;
    this.suppliers.set(id, supplier);
    return supplier;
  }

  async updateSupplier(id: string, updateSupplier: UpdateSupplier): Promise<Supplier | undefined> {
    const existing = this.suppliers.get(id);
    if (!existing) return undefined;

    const updated: Supplier = {
      ...existing,
      ...updateSupplier,
      updatedAt: new Date(),
    } as Supplier;

    // Recalculate segment type if relevant criteria changed
    if (updateSupplier.riskScore || updateSupplier.performanceScore || updateSupplier.innovationPotential ||
        updateSupplier.supplierComplexity || updateSupplier.marketAvailability || 
        updateSupplier.businessCriticality || updateSupplier.relationshipType) {
      
      const criteria: SupplierCriteria = {
        riskScore: parseFloat(updated.riskScore),
        performanceScore: parseFloat(updated.performanceScore),
        innovationPotential: updated.innovationPotential,
        supplierComplexity: updated.supplierComplexity,
        marketAvailability: updated.marketAvailability,
        businessCriticality: updated.businessCriticality,
        relationshipType: updated.relationshipType,
      };

      updated.segmentType = determineSupplierSegment(criteria);
    }

    this.suppliers.set(id, updated);
    return updated;
  }

  async deleteSupplier(id: string): Promise<boolean> {
    return this.suppliers.delete(id);
  }

  async getAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const id = randomUUID();
    const alert: Alert = {
      ...insertAlert,
      type: insertAlert.type as "risk" | "performance" | "contract" | "compliance",
      severity: insertAlert.severity as "low" | "medium" | "high" | "critical",
      supplierId: insertAlert.supplierId || null,
      isRead: insertAlert.isRead || 0,
      id,
      createdAt: new Date(),
    };
    this.alerts.set(id, alert);
    return alert;
  }

  async markAlertAsRead(id: string): Promise<boolean> {
    const alert = this.alerts.get(id);
    if (!alert) return false;
    
    const updated = { ...alert, isRead: 1 };
    this.alerts.set(id, updated);
    return true;
  }

  async deleteAlert(id: string): Promise<boolean> {
    return this.alerts.delete(id);
  }

  // Recalculate segments for all suppliers using the new scoring algorithm
  async recalculateAllSegments(): Promise<void> {
    this.suppliers.forEach((supplier) => {
      const criteria: SupplierCriteria = {
        riskScore: parseFloat(supplier.riskScore),
        performanceScore: parseFloat(supplier.performanceScore),
        innovationPotential: supplier.innovationPotential,
        supplierComplexity: supplier.supplierComplexity,
        marketAvailability: supplier.marketAvailability,
        businessCriticality: supplier.businessCriticality,
        relationshipType: supplier.relationshipType,
      };

      const newSegment = determineSupplierSegment(criteria);
      
      // Update the supplier's segment if it's different
      if (supplier.segmentType !== newSegment) {
        supplier.segmentType = newSegment;
        supplier.updatedAt = new Date();
      }
    });
  }

  // Financial Health Monitoring
  async getSupplierFinancials(supplierId: string): Promise<SupplierFinancials[]> {
    return Array.from(this.supplierFinancials.values()).filter(f => f.supplierId === supplierId);
  }

  async createSupplierFinancials(financials: InsertSupplierFinancials): Promise<SupplierFinancials> {
    const id = randomUUID();
    const financial: SupplierFinancials = {
      ...financials,
      id,
      lastUpdated: new Date(),
      createdAt: new Date(),
    } as SupplierFinancials;
    this.supplierFinancials.set(id, financial);
    return financial;
  }

  async updateSupplierFinancials(id: string, financials: Partial<InsertSupplierFinancials>): Promise<SupplierFinancials | undefined> {
    const existing = this.supplierFinancials.get(id);
    if (!existing) return undefined;

    const updated: SupplierFinancials = {
      ...existing,
      ...financials,
      lastUpdated: new Date(),
    } as SupplierFinancials;
    this.supplierFinancials.set(id, updated);
    return updated;
  }

  // Performance Analytics
  async getPerformanceMetrics(supplierId: string): Promise<PerformanceMetrics[]> {
    return Array.from(this.performanceMetrics.values()).filter(m => m.supplierId === supplierId);
  }

  async createPerformanceMetrics(metrics: InsertPerformanceMetrics): Promise<PerformanceMetrics> {
    const id = randomUUID();
    const metric: PerformanceMetrics = {
      ...metrics,
      id,
      createdAt: new Date(),
    } as PerformanceMetrics;
    this.performanceMetrics.set(id, metric);
    return metric;
  }

  // SLA Monitoring
  async getSlaMetrics(supplierId: string): Promise<SlaMetrics[]> {
    return Array.from(this.slaMetrics.values()).filter(s => s.supplierId === supplierId);
  }

  async createSlaMetrics(sla: InsertSlaMetrics): Promise<SlaMetrics> {
    const id = randomUUID();
    const slaMetric: SlaMetrics = {
      ...sla,
      id,
      createdAt: new Date(),
    } as SlaMetrics;
    this.slaMetrics.set(id, slaMetric);
    return slaMetric;
  }

  // Cost Analysis
  async getCostAnalysis(supplierId: string): Promise<CostAnalysis[]> {
    return Array.from(this.costAnalysis.values()).filter(c => c.supplierId === supplierId);
  }

  async createCostAnalysis(cost: InsertCostAnalysis): Promise<CostAnalysis> {
    const id = randomUUID();
    const analysis: CostAnalysis = {
      ...cost,
      id,
      createdAt: new Date(),
    } as CostAnalysis;
    this.costAnalysis.set(id, analysis);
    return analysis;
  }

  // Risk Predictions
  async getRiskPredictions(supplierId: string): Promise<RiskPrediction[]> {
    return Array.from(this.riskPredictions.values()).filter(r => r.supplierId === supplierId);
  }

  async createRiskPrediction(prediction: InsertRiskPrediction): Promise<RiskPrediction> {
    const id = randomUUID();
    const riskPred: RiskPrediction = {
      ...prediction,
      id,
      createdAt: new Date(),
    } as RiskPrediction;
    this.riskPredictions.set(id, riskPred);
    return riskPred;
  }

  // Enhanced Alerts
  async getEnhancedAlerts(): Promise<EnhancedAlert[]> {
    return Array.from(this.enhancedAlerts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createEnhancedAlert(alert: InsertEnhancedAlert): Promise<EnhancedAlert> {
    const id = randomUUID();
    const enhancedAlert: EnhancedAlert = {
      ...alert,
      id,
      createdAt: new Date(),
    } as EnhancedAlert;
    this.enhancedAlerts.set(id, enhancedAlert);
    return enhancedAlert;
  }
}

export const storage = new MemStorage();
