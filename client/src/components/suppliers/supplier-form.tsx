import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { insertSupplierSchema, type InsertSupplier, type Supplier } from "@shared/schema";
import { useCreateSupplier, useUpdateSupplier } from "@/hooks/use-suppliers";
import { useToast } from "@/hooks/use-toast";
import { SUPPLIER_SEGMENTS, SUPPLIER_COMPLEXITY, MARKET_AVAILABILITY, BUSINESS_CRITICALITY, RELATIONSHIP_TYPE } from "@/lib/constants";

interface SupplierFormProps {
  supplier?: Supplier;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function SupplierForm({ supplier, onSuccess, onCancel }: SupplierFormProps) {
  const { toast } = useToast();
  const createSupplier = useCreateSupplier();
  const updateSupplier = useUpdateSupplier();

  const form = useForm<InsertSupplier>({
    resolver: zodResolver(insertSupplierSchema),
    defaultValues: supplier ? {
      name: supplier.name,
      category: supplier.category,
      segmentType: supplier.segmentType,
      annualSpend: supplier.annualSpend,
      riskScore: supplier.riskScore,
      performanceScore: supplier.performanceScore,
      esgScore: supplier.esgScore,
      innovationPotential: supplier.innovationPotential,
      supplierComplexity: supplier.supplierComplexity,
      marketAvailability: supplier.marketAvailability,
      businessCriticality: supplier.businessCriticality,
      relationshipType: supplier.relationshipType,
      contactInfo: supplier.contactInfo,
      tags: supplier.tags,
      notes: supplier.notes,
    } : {
      name: "",
      category: "",
      segmentType: "commodity_partnerships",
      annualSpend: "0",
      riskScore: "1.0",
      performanceScore: "50.0",
      esgScore: "C",
      innovationPotential: 1,
      supplierComplexity: "low",
      marketAvailability: "many_alternatives",
      businessCriticality: "routine",
      relationshipType: "transactional",
      contactInfo: {},
      tags: [],
      notes: "",
    },
  });

  const onSubmit = async (data: InsertSupplier) => {
    try {
      if (supplier) {
        await updateSupplier.mutateAsync({ id: supplier.id, ...data });
        toast({
          title: "Success",
          description: "Supplier updated successfully",
        });
      } else {
        await createSupplier.mutateAsync(data);
        toast({
          title: "Success",
          description: "Supplier created successfully",
        });
      }
      onSuccess?.();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save supplier",
        variant: "destructive",
      });
    }
  };

  const isPending = createSupplier.isPending || updateSupplier.isPending;

  return (
    <Card data-testid="supplier-form">
      <CardHeader>
        <CardTitle>{supplier ? "Edit Supplier" : "Add New Supplier"}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supplier Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter supplier name" {...field} data-testid="input-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Technology, Raw Materials" {...field} data-testid="input-category" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="segmentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supplier Segment</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-segment-type">
                          <SelectValue placeholder="Select supplier segment" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(SUPPLIER_SEGMENTS).map(([key, segment]) => (
                          <SelectItem key={key} value={key}>
                            {segment.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="annualSpend"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Annual Spend ($)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} data-testid="input-annual-spend" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="riskScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Score (1-10)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.1" 
                        min="1" 
                        max="10" 
                        placeholder="1.0" 
                        {...field} 
                        data-testid="input-risk-score"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="performanceScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Performance Score (%)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.1" 
                        min="0" 
                        max="100" 
                        placeholder="50.0" 
                        {...field} 
                        data-testid="input-performance-score"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="esgScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ESG Score</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-esg-score">
                          <SelectValue placeholder="Select ESG score" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="C+">C+</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        <SelectItem value="C-">C-</SelectItem>
                        <SelectItem value="D">D</SelectItem>
                        <SelectItem value="F">F</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="innovationPotential"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Innovation Potential (1-10)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        min="1" 
                        max="10" 
                        placeholder="1" 
                        {...field} 
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        data-testid="input-innovation-potential"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="supplierComplexity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supplier Complexity</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-supplier-complexity">
                          <SelectValue placeholder="Select complexity level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(SUPPLIER_COMPLEXITY).map(([key, complexity]) => (
                          <SelectItem key={key} value={key}>
                            {complexity.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="marketAvailability"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Market Availability</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-market-availability">
                          <SelectValue placeholder="Select market availability" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(MARKET_AVAILABILITY).map(([key, availability]) => (
                          <SelectItem key={key} value={key}>
                            {availability.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="businessCriticality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Criticality</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-business-criticality">
                          <SelectValue placeholder="Select business criticality" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(BUSINESS_CRITICALITY).map(([key, criticality]) => (
                          <SelectItem key={key} value={key}>
                            {criticality.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="relationshipType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relationship Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-relationship-type">
                          <SelectValue placeholder="Select relationship type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(RELATIONSHIP_TYPE).map(([key, relationship]) => (
                          <SelectItem key={key} value={key}>
                            {relationship.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Additional notes about the supplier..." 
                      className="min-h-20"
                      {...field} 
                      data-testid="textarea-notes"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onCancel}
                disabled={isPending}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isPending}
                data-testid="button-submit"
              >
                {isPending ? "Saving..." : supplier ? "Update Supplier" : "Create Supplier"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
