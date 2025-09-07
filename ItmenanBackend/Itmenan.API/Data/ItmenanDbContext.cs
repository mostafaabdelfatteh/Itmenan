using Microsoft.EntityFrameworkCore;
using Itmenan.API.Models;

namespace Itmenan.API.Data
{
    public class ItmenanDbContext : DbContext
    {
        public ItmenanDbContext(DbContextOptions<ItmenanDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<LabTest> LabTests { get; set; }
        public DbSet<LabResult> LabResults { get; set; }
        public DbSet<LabTestType> LabTestTypes { get; set; }
        public DbSet<AIAnalysis> AIAnalyses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User configuration
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasIndex(e => e.Email).IsUnique();
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
            });

            // LabTest configuration
            modelBuilder.Entity<LabTest>(entity =>
            {
                entity.HasOne(d => d.User)
                    .WithMany(p => p.LabTests)
                    .HasForeignKey(d => d.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
            });

            // LabResult configuration
            modelBuilder.Entity<LabResult>(entity =>
            {
                entity.HasOne(d => d.LabTest)
                    .WithMany(p => p.Results)
                    .HasForeignKey(d => d.LabTestId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
            });

            // AIAnalysis configuration
            modelBuilder.Entity<AIAnalysis>(entity =>
            {
                entity.HasOne(d => d.LabTest)
                    .WithMany()
                    .HasForeignKey(d => d.LabTestId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
            });

            // LabTestType configuration
            modelBuilder.Entity<LabTestType>(entity =>
            {
                entity.HasIndex(e => e.Id).IsUnique();
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
            });

            // Seed data for LabTestTypes
            SeedLabTestTypes(modelBuilder);
        }

        private void SeedLabTestTypes(ModelBuilder modelBuilder)
        {
            var labTestTypes = new List<LabTestType>
            {
                // Blood Tests
                new() { Id = "cbc", ArabicName = "صورة دم كاملة", EnglishName = "Complete Blood Count", Abbreviation = "CBC", Category = "تحاليل الدم" },
                new() { Id = "hemoglobin", ArabicName = "الهيموجلوبين", EnglishName = "Hemoglobin", Abbreviation = "Hb", Category = "تحاليل الدم" },
                new() { Id = "hematocrit", ArabicName = "الهيماتوكريت", EnglishName = "Hematocrit", Abbreviation = "Hct", Category = "تحاليل الدم" },
                new() { Id = "wbc", ArabicName = "عدد كريات الدم البيضاء", EnglishName = "White Blood Cell Count", Abbreviation = "WBC", Category = "تحاليل الدم" },
                new() { Id = "rbc", ArabicName = "عدد كريات الدم الحمراء", EnglishName = "Red Blood Cell Count", Abbreviation = "RBC", Category = "تحاليل الدم" },
                new() { Id = "platelets", ArabicName = "عدد الصفائح الدموية", EnglishName = "Platelet Count", Abbreviation = "PLT", Category = "تحاليل الدم" },

                // Biochemistry
                new() { Id = "glucose", ArabicName = "السكر في الدم", EnglishName = "Blood Glucose", Abbreviation = "GLU", Category = "الكيمياء الحيوية" },
                new() { Id = "hba1c", ArabicName = "السكر التراكمي", EnglishName = "Hemoglobin A1c", Abbreviation = "HbA1c", Category = "الكيمياء الحيوية" },
                new() { Id = "cholesterol", ArabicName = "الكوليسترول الكلي", EnglishName = "Total Cholesterol", Abbreviation = "TC", Category = "الكيمياء الحيوية" },
                new() { Id = "hdl", ArabicName = "الكوليسترول الجيد", EnglishName = "High-Density Lipoprotein", Abbreviation = "HDL", Category = "الكيمياء الحيوية" },
                new() { Id = "ldl", ArabicName = "الكوليسترول الضار", EnglishName = "Low-Density Lipoprotein", Abbreviation = "LDL", Category = "الكيمياء الحيوية" },
                new() { Id = "triglycerides", ArabicName = "الدهون الثلاثية", EnglishName = "Triglycerides", Abbreviation = "TG", Category = "الكيمياء الحيوية" },

                // Liver Function
                new() { Id = "alt", ArabicName = "إنزيم الكبد ALT", EnglishName = "Alanine Aminotransferase", Abbreviation = "ALT", Category = "وظائف الكبد" },
                new() { Id = "ast", ArabicName = "إنزيم الكبد AST", EnglishName = "Aspartate Aminotransferase", Abbreviation = "AST", Category = "وظائف الكبد" },
                new() { Id = "bilirubin", ArabicName = "البيليروبين", EnglishName = "Bilirubin", Abbreviation = "BIL", Category = "وظائف الكبد" },
                new() { Id = "albumin", ArabicName = "الألبومين", EnglishName = "Albumin", Abbreviation = "ALB", Category = "وظائف الكبد" },

                // Kidney Function
                new() { Id = "creatinine", ArabicName = "الكرياتينين", EnglishName = "Creatinine", Abbreviation = "CREA", Category = "وظائف الكلى" },
                new() { Id = "urea", ArabicName = "اليوريا", EnglishName = "Urea", Abbreviation = "BUN", Category = "وظائف الكلى" },
                new() { Id = "uric_acid", ArabicName = "حمض اليوريك", EnglishName = "Uric Acid", Abbreviation = "UA", Category = "وظائف الكلى" },

                // Thyroid
                new() { Id = "tsh", ArabicName = "هرمون الغدة الدرقية", EnglishName = "Thyroid Stimulating Hormone", Abbreviation = "TSH", Category = "الغدة الدرقية" },
                new() { Id = "t3", ArabicName = "هرمون T3", EnglishName = "Triiodothyronine", Abbreviation = "T3", Category = "الغدة الدرقية" },
                new() { Id = "t4", ArabicName = "هرمون T4", EnglishName = "Thyroxine", Abbreviation = "T4", Category = "الغدة الدرقية" },

                // Vitamins
                new() { Id = "vitamin_d", ArabicName = "فيتامين د", EnglishName = "Vitamin D", Abbreviation = "Vit D", Category = "الفيتامينات" },
                new() { Id = "vitamin_b12", ArabicName = "فيتامين ب12", EnglishName = "Vitamin B12", Abbreviation = "Vit B12", Category = "الفيتامينات" },
                new() { Id = "folate", ArabicName = "حمض الفوليك", EnglishName = "Folate", Abbreviation = "FOL", Category = "الفيتامينات" },

                // Hormones
                new() { Id = "testosterone", ArabicName = "هرمون التستوستيرون", EnglishName = "Testosterone", Abbreviation = "TESTO", Category = "الهرمونات" },
                new() { Id = "estradiol", ArabicName = "هرمون الإستروجين", EnglishName = "Estradiol", Abbreviation = "E2", Category = "الهرمونات" },
                new() { Id = "progesterone", ArabicName = "هرمون البروجسترون", EnglishName = "Progesterone", Abbreviation = "PROG", Category = "الهرمونات" },
                new() { Id = "lh", ArabicName = "هرمون اللوتين", EnglishName = "Luteinizing Hormone", Abbreviation = "LH", Category = "الهرمونات" },
                new() { Id = "fsh", ArabicName = "هرمون المنبه للجريب", EnglishName = "Follicle Stimulating Hormone", Abbreviation = "FSH", Category = "الهرمونات" },
                new() { Id = "prolactin", ArabicName = "هرمون البرولاكتين", EnglishName = "Prolactin", Abbreviation = "PRL", Category = "الهرمونات" },
                new() { Id = "cortisol", ArabicName = "هرمون الكورتيزول", EnglishName = "Cortisol", Abbreviation = "CORT", Category = "الهرمونات" },
                new() { Id = "insulin", ArabicName = "هرمون الأنسولين", EnglishName = "Insulin", Abbreviation = "INS", Category = "الهرمونات" },
                new() { Id = "gh", ArabicName = "هرمون النمو", EnglishName = "Growth Hormone", Abbreviation = "GH", Category = "الهرمونات" },
                new() { Id = "igf1", ArabicName = "عامل النمو الشبيه بالأنسولين", EnglishName = "Insulin-like Growth Factor-1", Abbreviation = "IGF-1", Category = "الهرمونات" }
            };

            modelBuilder.Entity<LabTestType>().HasData(labTestTypes);
        }
    }
}

