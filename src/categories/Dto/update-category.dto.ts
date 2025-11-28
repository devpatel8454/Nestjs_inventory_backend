import { PartialType } from "@nestjs/mapped-types";
import { createCategoriesDto } from "./create-category.dto.ts";

export class updateCategoryDto extends PartialType(createCategoriesDto){}