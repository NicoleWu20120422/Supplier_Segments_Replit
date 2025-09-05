import { type Supplier, type InsertSupplier, type UpdateSupplier, type Alert, type InsertAlert } from "@shared/schema";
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
}

export class MemStorage implements IStorage {
  private suppliers: Map<string, Supplier>;
  private alerts: Map<string, Alert>;

  constructor() {
    this.suppliers = new Map();
    this.alerts = new Map();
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
}

export const storage = new MemStorage();
