import { query } from '@/shared/lib/db';

export interface CategoryPolicy {
  policy_id: string;
  department_id: string;
  category_id: string;
  category_name: string;
  daily_limit: string;
  created_at: string;
  updated_at: string;
}

export interface DepartmentSummary {
  department_id: string;
  department_name: string;
}

export interface PolicyCategory {
  category_id: string;
  category_name: string;
  category_code: string;
}

interface CategoryPolicyRow {
  policy_id: string;
  department_id: string;
  category_id: string;
  category_name: string | null;
  daily_limit: string;
  created_at: string | Date;
  updated_at: string | Date;
}

function normalizePolicy(row: CategoryPolicyRow): CategoryPolicy {
  return {
    policy_id: row.policy_id,
    department_id: row.department_id,
    category_id: row.category_id,
    category_name: row.category_name ?? `Category #${row.category_id}`,
    daily_limit: row.daily_limit,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getDepartmentPolicies(departmentId: string): Promise<CategoryPolicy[]> {
  const sql = `
    SELECT
      p.policy_id::text,
      p.department_id::text,
      p.category_id::text,
      c.name AS category_name,
      p.daily_limit::text,
      p.created_at,
      p.updated_at
    FROM company_category_policy p
    LEFT JOIN category c ON p.category_id = c.category_id
    WHERE p.department_id = $1
    ORDER BY c.name ASC, p.policy_id ASC
  `;

  const result = await query<CategoryPolicyRow>(sql, [departmentId]);
  return result.rows.map(normalizePolicy);
}

export async function getDepartmentList(): Promise<DepartmentSummary[]> {
  const sql = `
    SELECT department_id::text, name AS department_name
    FROM department
    ORDER BY name ASC
  `;

  const result = await query<DepartmentSummary>(sql);
  return result.rows;
}

export async function getPolicyCategories(): Promise<PolicyCategory[]> {
  const sql = `
    SELECT
      category_id::text AS category_id,
      name AS category_name,
      category_code
    FROM category
    ORDER BY name ASC
  `;

  const result = await query<PolicyCategory>(sql);
  return result.rows;
}

export async function createDepartmentPolicy(
  departmentId: string,
  categoryId: string,
  dailyLimit: number,
): Promise<CategoryPolicy> {
  const existingPolicySql = `
    SELECT
      p.policy_id::text,
      p.department_id::text,
      p.category_id::text,
      c.name AS category_name,
      p.daily_limit::text,
      p.created_at,
      p.updated_at
    FROM company_category_policy p
    LEFT JOIN category c ON p.category_id = c.category_id
    WHERE p.department_id = $1 AND p.category_id = $2
  `;

  const existingPolicyResult = await query<CategoryPolicyRow>(existingPolicySql, [departmentId, categoryId]);
  if (existingPolicyResult.rows.length > 0) {
    throw new Error('Policy already exists for this department and category');
  }

  const insertSql = `
    WITH next_policy AS (
      SELECT COALESCE(MAX(policy_id), 0) + 1 AS policy_id
      FROM company_category_policy
    )
    INSERT INTO company_category_policy (
      policy_id,
      department_id,
      category_id,
      daily_limit
    )
    SELECT
      next_policy.policy_id,
      $1::bigint,
      $2::bigint,
      $3::bigint
    FROM next_policy
    RETURNING
      policy_id::text,
      department_id::text,
      category_id::text,
      daily_limit::text,
      created_at,
      updated_at
  `;

  const insertResult = await query<Omit<CategoryPolicyRow, 'category_name'>>(insertSql, [
    departmentId,
    categoryId,
    dailyLimit,
  ]);

  const created = insertResult.rows[0];
  const categoryResult = await query<{ name: string }>(
    `SELECT name FROM category WHERE category_id = $1`,
    [categoryId],
  );

  return normalizePolicy({
    ...created,
    category_name: categoryResult.rows[0]?.name ?? null,
  });
}

export async function updateDepartmentPolicy(policyId: string, dailyLimit: number): Promise<CategoryPolicy> {
  const sql = `
    UPDATE company_category_policy p
    SET daily_limit = $1, updated_at = NOW()
    FROM category c
    WHERE p.policy_id = $2
      AND c.category_id = p.category_id
    RETURNING
      p.policy_id::text,
      p.department_id::text,
      p.category_id::text,
      c.name AS category_name,
      p.daily_limit::text,
      p.created_at,
      p.updated_at
  `;

  const result = await query<CategoryPolicyRow>(sql, [dailyLimit, policyId]);
  if (result.rows.length === 0) {
    throw new Error(`Policy with id ${policyId} not found`);
  }

  return normalizePolicy(result.rows[0]);
}
