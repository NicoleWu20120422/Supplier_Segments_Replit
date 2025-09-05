import { type Supplier, type InsertSupplier, type UpdateSupplier, type Alert, type InsertAlert } from "@shared/schema";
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
    // Strategic suppliers
    const strategic1: Supplier = {
      id: randomUUID(),
      name: "TechCorp Solutions",
      category: "Technology Hardware",
      quadrant: "strategic",
      annualSpend: "2400000.00",
      riskScore: "9.2",
      performanceScore: "94.20",
      esgScore: "A",
      innovationPotential: 9,
      matrixPosition: { x: 20, y: 30 },
      contactInfo: { email: "contact@techcorp.com", phone: "+1-555-0123" },
      tags: ["critical", "technology"],
      notes: "Primary technology supplier with high innovation potential",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const strategic2: Supplier = {
      id: randomUUID(),
      name: "GlobalSteel Ltd",
      category: "Raw Materials",
      quadrant: "strategic",
      annualSpend: "1800000.00",
      riskScore: "8.7",
      performanceScore: "91.50",
      esgScore: "B+",
      innovationPotential: 6,
      matrixPosition: { x: 40, y: 60 },
      contactInfo: { email: "orders@globalsteel.com", phone: "+1-555-0456" },
      tags: ["materials", "high-risk"],
      notes: "Key raw materials supplier with geopolitical risk concerns",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Leverage suppliers
    const leverage1: Supplier = {
      id: randomUUID(),
      name: "Standard Materials Inc",
      category: "Raw Materials",
      quadrant: "leverage",
      annualSpend: "980000.00",
      riskScore: "3.4",
      performanceScore: "98.40",
      esgScore: "A+",
      innovationPotential: 4,
      matrixPosition: { x: 35, y: 25 },
      contactInfo: { email: "sales@standardmaterials.com", phone: "+1-555-0789" },
      tags: ["reliable", "cost-effective"],
      notes: "Excellent performance with competitive pricing",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const leverage2: Supplier = {
      id: randomUUID(),
      name: "Bulk Commodities Co",
      category: "Commodities",
      quadrant: "leverage",
      annualSpend: "1200000.00",
      riskScore: "2.8",
      performanceScore: "97.10",
      esgScore: "A",
      innovationPotential: 3,
      matrixPosition: { x: 60, y: 50 },
      contactInfo: { email: "procurement@bulkcommodities.com", phone: "+1-555-0321" },
      tags: ["volume", "efficient"],
      notes: "High volume supplier with excellent logistics",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Bottleneck suppliers
    const bottleneck1: Supplier = {
      id: randomUUID(),
      name: "Rare Materials Ltd",
      category: "Specialty Components",
      quadrant: "bottleneck",
      annualSpend: "340000.00",
      riskScore: "7.9",
      performanceScore: "89.10",
      esgScore: "B+",
      innovationPotential: 7,
      matrixPosition: { x: 55, y: 65 },
      contactInfo: { email: "info@rarematerials.com", phone: "+1-555-0654" },
      tags: ["specialty", "limited-sources"],
      notes: "Limited alternative suppliers available",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Non-critical suppliers
    const nonCritical1: Supplier = {
      id: randomUUID(),
      name: "Office Supplies Co",
      category: "Office Equipment",
      quadrant: "non-critical",
      annualSpend: "45000.00",
      riskScore: "1.2",
      performanceScore: "95.30",
      esgScore: "B",
      innovationPotential: 2,
      matrixPosition: { x: 40, y: 30 },
      contactInfo: { email: "orders@officesupplies.com", phone: "+1-555-0987" },
      tags: ["routine", "office"],
      notes: "Standard office supplies procurement",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    [strategic1, strategic2, leverage1, leverage2, bottleneck1, nonCritical1].forEach(supplier => {
      this.suppliers.set(supplier.id, supplier);
    });

    // Seed alerts
    const alert1: Alert = {
      id: randomUUID(),
      supplierId: strategic1.id,
      type: "risk",
      severity: "high",
      title: "Elevated Risk Score",
      description: "TechCorp Solutions risk score has increased to 9.2 due to supply chain disruptions",
      isRead: 0,
      createdAt: new Date(),
    };

    const alert2: Alert = {
      id: randomUUID(),
      supplierId: strategic2.id,
      type: "risk",
      severity: "medium",
      title: "Geopolitical Risk Alert",
      description: "GlobalSteel Ltd operations may be affected by regional trade tensions",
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
    const id = randomUUID();
    const supplier: Supplier = {
      ...insertSupplier,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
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
    };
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
}

export const storage = new MemStorage();
