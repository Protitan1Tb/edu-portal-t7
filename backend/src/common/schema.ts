import { UserRole } from '@src/repos/entities/User';
import { z } from 'zod';

const roleSchema = z.enum(['lecturer', 'student', 'admin', 'accountant'], {
  error: (iss) =>
    iss.input === undefined
      ? 'role is required'
      : 'role must be one of: lecturer | student | admin | accountant',
});

const usernameSchema = z
  .string({
    error: (iss) =>
      iss.input === undefined ? 'username is required' : 'username must be a string',
  })
  .trim()
  .regex(/^\d+$/, { error: 'username must contain digits only' })
  .length(10, { error: 'username must be exactly 10 characters' });

const passwordSchema = z
  .string({
    error: (iss) =>
      iss.input === undefined ? 'password is required' : 'password must be a string',
  })
  .min(6, { error: 'password must be at least 6 characters' })
  .max(20, { error: 'password must be at most 20 characters' })
  .refine((s) => /^[A-Za-z0-9]+$/.test(s), {
    error: 'password can contain only letters and numbers',
  })
  .refine((s) => /[a-z]/.test(s), { error: 'password must include a lowercase letter' })
  .refine((s) => /[A-Z]/.test(s), { error: 'password must include an uppercase letter' })
  .refine((s) => /\d/.test(s), { error: 'password must include a number' });

const emailSchema = z
  .string({
    error: (iss) => (iss.input === undefined ? 'email is required' : 'email must be a string'),
  })
  .trim()
  // z.email() là API v4 (top-level). pipe để validate sau khi trim
  .pipe(z.email({ error: 'email is invalid' }));

const forget_password_token = z
  .string()
  .trim()
  .optional() // Cho phép không gửi trường này lên
  .nullable(); // Cho phép giá trị null

export const registerSchema = z
  .object({
    username: usernameSchema,
    password: passwordSchema,
    email: emailSchema,
    role: roleSchema,
    forget_password_token: forget_password_token,
  })
  .strict(); // optional: chặn field thừa

export const loginSchema = z
  .object({
    username: z
      .string({
        error: (iss) =>
          iss.input === undefined ? 'username is required' : 'username must be a string',
      })
      .trim()
      .regex(/^\d+$/, { error: 'username must contain digits only' })
      .length(10, { error: 'username must be exactly 10 digits' }),

    password: z
      .string({
        error: (iss) =>
          iss.input === undefined ? 'password is required' : 'password must be a string',
      })
      .min(1, { error: 'password is required' }),
  })
  .strict();

export const forgetPasswordSchema = z.object({
  email: z
    .string({
      error: (iss) => (iss.input === undefined ? 'email is required' : 'email must be a string'),
    })
    .trim()
    // z.email() là API v4 (top-level). pipe để validate sau khi trim
    .pipe(z.email({ error: 'email is invalid' })),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'The token code is required.'),
  newPassword: z
    .string({
      error: (iss) =>
        iss.input === undefined ? 'password is required' : 'password must be a string',
    })
    .min(6, { error: 'password must be at least 6 characters' })
    .max(20, { error: 'password must be at most 20 characters' })
    .refine((s) => /^[A-Za-z0-9]+$/.test(s), {
      error: 'password can contain only letters and numbers',
    })
    .refine((s) => /[a-z]/.test(s), { error: 'password must include a lowercase letter' })
    .refine((s) => /[A-Z]/.test(s), { error: 'password must include an uppercase letter' })
    .refine((s) => /\d/.test(s), { error: 'password must include a number' }),
});

export const createCourseSchema = z.object({
  code: z
    .string({
      error: (iss) => (iss.input === undefined ? 'code is required' : 'code must be a string'),
    })
    .trim()
    .max(8, { message: 'Mã code tối đa 8 ký tự' })
    .regex(/^[A-Z]{4}[0-9]+$/, {
      message: 'Mã code phải bắt đầu bằng 4 chữ in hoa và theo sau là các số (Ví dụ: ABCD1234)',
    }),
  title: z
    .string({
      error: (iss) => (iss.input === undefined ? 'title is required' : 'title must be a string'),
    })
    .trim()
    .regex(/^[\p{Lu}][\p{L}\s]+$/u, {
      message:
        'Nội dung phải bắt đầu bằng chữ hoa, chỉ chứa chữ cái (Tiếng Việt/Anh) và khoảng trắng',
    })
    .min(5, 'Nội dung quá ngắn'),
  content: z
    .string({
      error: (iss) =>
        iss.input === undefined ? 'content is required' : 'content must be a string',
    })
    .trim()
    .regex(/^[A-Z0-9\s]+$/, {
      error: 'content must contain only uppercase letters and digits',
    })
    .min(5, { error: 'content must be at least 5 characters long' }),
  price: z.coerce
    .number({
      error: (iss) => (iss.input === undefined ? 'price is required' : 'price must be a number'),
    })
    .int('Price must be an integer') // Phải là số nguyên
    .positive('Price must be positive') // Phải là số dương
    // Kiểm tra 3 chữ số cuối là 0 (Số đó phải chia hết cho 1000)
    .refine((val) => val % 1000 === 0, {
      message: 'Price must end in 000 (e.g., 50000, 120000)',
    }),
  parentCourseId: z
    .int('Parent Course  be an integer') // Phải là số nguyên
    .positive('Parent Course  be positive')
    .optional(), // Phải là số dương
  credit: z.coerce
    .number({
      error: (iss) => (iss.input === undefined ? 'credit is required' : 'credit must be a number'),
    })
    .int('Credit must be an integer')
    .min(1, 'Credit must be at least 1')
    .max(10, 'Credit must be at most 10'),
});

export const updateCourseSchema = createCourseSchema.partial();

export const createRoomSchema = z.object({
  code: z
    .string({
      error: (iss) => (iss.input === undefined ? 'code is required' : 'code must be a string'),
    })
    .trim()
    .regex(/^[ABCD][0-5][0-2][0-9]$/, {
      error: 'block must start with A/B/C/D followed by 3 digits (Hundreds <= 5, Tens <= 2)',
    }),
  block: z
    .string({
      error: (iss) => (iss.input === undefined ? 'block is required' : 'block must be a string'),
    })
    .trim()
    .length(1, { message: 'Must be exactly 1 character long' })
    .regex(/^[A-Z]$/, { message: 'Must be a single uppercase letter (A-Z)' }),
  numberOfSeats: z.coerce
    .number({
      error: (iss) =>
        iss.input === undefined ? 'numberOfSeats is required' : 'numberOfSeats must be a number',
    })
    .int('numberOfSeats must be an integer') // Phải là số nguyên
    .positive('numberOfSeats must be positive') // Phải là số dương
    .max(60, 'numberOfSeats must be less than or equal to 60'),
});
export const updateRoomSchema = createRoomSchema.partial();

export const getListUserSchema = z.object({
  role: z.enum(Object.values(UserRole)).optional(),
});

export const CreateClassSchema = z
  .object({
    course_id: z.number().int().positive(),
    lecturer_id: z.number().int().positive(),
    room_id: z.number().int().positive(),
    semester_id: z.number().int().positive(),

    count: z.number().int().min(15, 'Sĩ số lớp phải ít nhất là 15'),

    from_session: z.number().int().min(1).max(12, 'Tiết học phải từ 1 đến 12'),
    to_session: z.number().int().min(1).max(12, 'Tiết học phải từ 1 đến 12'),
  })
  .refine((data) => data.from_session < data.to_session, {
    message: 'Tiết kết thúc phải lớn hơn tiết bắt đầu ',
    path: ['to_session'],
  });

export const GetListClassSchema = z.object({
  semester_id: z.coerce.number().int().positive().optional(),
});

export const RegisterClassSchema = z.object({
  student_id: z.number().int().positive(),
  class_id: z.number().int().positive(),
});

export const createPolicySchema = z.object({
  name: z
    .string({
      error: (iss) => (iss.input === undefined ? 'name is required' : 'name must be a string'),
    })
    .trim()
    .min(1, { message: 'name must not be empty' }),

  discount_percent: z.coerce
    .number({
      error: (iss) =>
        iss.input === undefined
          ? 'discount_percent is required'
          : 'discount_percent must be a number',
    })
    .min(0, 'discount_percent must be positive or zero')
    .max(100, 'discount_percent must be less than or equal to 100'),
});

export const updatePolicySchema = createPolicySchema.omit({ name: true }).partial();

export const createTransactionSchema = z.object({
  user_id: z.coerce.number().int().positive(),

  semester_id: z.coerce.number().int().positive(),

  status: z.enum(['paid', 'overdue'], {
    error: (iss) =>
      iss.input === undefined ? 'type is required' : 'role must be one of: paid | overdue ',
  }),

  value: z.coerce.number().positive('Value must be a positive number'),
});

export const createSettingSchema = z.object({
  name: z
    .string({
      error: (iss) => (iss.input === undefined ? 'name is required' : 'name must be a string'),
    })
    .trim()
    .min(1, { message: 'name must not be empty' }),
  value: z
    .string({
      error: (iss) => (iss.input === undefined ? 'value is required' : 'value must be a string'),
    })
    .trim()
    .nullable()
    .optional(),
});

export const updateSettingSchema = z.object({
  value: z
    .string({
      error: (iss) => (iss.input === undefined ? 'value is required' : 'value must be a string'),
    })
    .trim()
    .nullable()
    .optional(),
});

export const updateSettingsBulkSchema = z.record(z.string(), z.string().nullable());
