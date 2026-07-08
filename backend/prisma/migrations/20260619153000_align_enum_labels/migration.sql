-- Align PostgreSQL enum labels with prisma/schema.prisma

ALTER TYPE "FrontendFamework" RENAME VALUE 'REACT' TO 'React';
ALTER TYPE "FrontendFamework" RENAME VALUE 'VUE' TO 'Vue';
ALTER TYPE "FrontendFamework" RENAME VALUE 'ANGULAR' TO 'Angular';

ALTER TYPE "Level" RENAME VALUE 'JUNIOR' TO 'Junior';
ALTER TYPE "Level" RENAME VALUE 'MIDDLE' TO 'Middle';
ALTER TYPE "Level" RENAME VALUE 'SENIOR' TO 'Senior';

ALTER TYPE "Competence" RENAME VALUE 'FULLSTACK' TO 'Fullstack';
ALTER TYPE "Competence" RENAME VALUE 'FRONTEND' TO 'Frontend';
ALTER TYPE "Competence" RENAME VALUE 'BACKEND' TO 'Backend';
