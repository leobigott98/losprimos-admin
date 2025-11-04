'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { pool } from '../config/mysql';
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { FieldPacket, QueryResult, RowDataPacket } from 'mysql2';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { createPasswordReset, generateToken, getUserIdByEmail, validateAndConsumeToken  } from './password-reset';
import nodemailer from 'nodemailer';

const FillingsFormSchema = z.object({
    sabor_id: z.number(),
    sabor_nombre: z.string(),
    sabor_disponible: z.number(),
    sabor_categoria: z.enum(['normal', 'premium', 'refresco', 'lipton']),
    creado: z.date(),
    actualizado: z.date(),
})

const CreateFilling = FillingsFormSchema.omit({sabor_id: true, sabor_disponible: true, creado: true, actualizado: true});

export async function createFilling(
  prevState: string | undefined,
  formData: FormData
): Promise<string> {
    const { sabor_nombre, sabor_categoria} = CreateFilling.parse({
        sabor_nombre: formData.get('sabor_nombre'),
        sabor_categoria: formData.get('sabor_categoria'),
    })

    try {
        const [response]: [RowDataPacket[][], FieldPacket[]] = await pool.query('CALL add_sabor(?, ?)', [sabor_nombre, sabor_categoria]);
        const result: RowDataPacket = response[0][0];
        return result.results as string
    } catch (error) {
        console.error('Database Error:', error);
        return 'Fallo del sistema'
        //throw new Error('Failed to create new filling.');
    }
    //revalidatePath('/dashboard/fillings');
    //redirect('/dashboard/fillings');
}

const DeliveryZonesFormSchema = z.object({
    zona_id: z.number(),
    zona_nombre: z.string(),
    zona_cod: z.string(),
    zona_precio: z.number(),
    status_valor: z.enum(['1', '2']),
    create_at: z.date(),
    actualizado: z.date(),
})

const CreateDeliveryZone = DeliveryZonesFormSchema.omit({zona_id: true, zona_cod: true, create_at: true, actualizado: true, status_valor: true});

export async function createDeliveryZone(
  prevState: string | undefined,
  formData: FormData
): Promise<string> {
  try {
    const { zona_nombre, zona_precio} = CreateDeliveryZone.parse({
        zona_nombre: formData.get('zona_nombre'),
        zona_precio: Number(formData.get('zona_precio')),
    })

    
        const [response]: [RowDataPacket[][], FieldPacket[]] = await pool.query('CALL add_zona(?, ?)', [zona_nombre, zona_precio]);
        const result: RowDataPacket = response[0][0];
        return result.results as string
    } catch (error) {
        console.error('Database Error:', error);
        return 'Fallo del sistema'
        //throw new Error('Failed to create new filling.');
    }
    //revalidatePath('/dashboard/fillings');
    //redirect('/dashboard/fillings');
}

const ProductFormSchema = z.object({
    menu_nombre: z.string(),
    menu_restaurante: z.number(),
    menu_categoria: z.number(),
    menu_descripcion: z.string(),
    menu_precio: z.number(),
})

const CreateProduct = ProductFormSchema.omit({});

export async function createProduct(
  prevState: string | undefined,
  formData: FormData
): Promise<string> {
  try {
    const { menu_nombre, menu_restaurante, menu_categoria, menu_descripcion, menu_precio } = CreateProduct.parse({
        menu_nombre: formData.get('menu_producto'),
        menu_restaurante: Number(formData.get('rest_valor')),
        menu_categoria: Number(formData.get('categoria_valor')),
        menu_descripcion: formData.get('menu_descripcion'),
        menu_precio: Number(formData.get('menu_precio')),
    })

    
        const [response]: [RowDataPacket[][], FieldPacket[]] = await pool.query('CALL add_prod_menu(?, ?, ?, ?, ?)', [menu_restaurante, menu_categoria, menu_nombre, menu_descripcion, menu_precio]);
        const result: RowDataPacket = response[0][0];
        return result.results as string
    } catch (error) {
        console.error('Database Error:', error);
        return 'Fallo del sistema'
        //throw new Error('Failed to create new filling.');
    }
    //revalidatePath('/dashboard/fillings');
    //redirect('/dashboard/fillings');
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Credenciales Inválidas.';
        default:
          return 'Algo sucedió.';
      }
    }
    throw error;
  }
}

export async function registerUser(
  prevState: string | undefined,
  formData: FormData,
) {
  const nombre = formData.get('nombre') as string;
  const apellido = formData.get('apellido') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const passwordConfirm = formData.get('passwordConfirm') as string;

  if (password !== passwordConfirm) {
    return 'Las contraseñas no coinciden.';
  }

  const schema = z.object({
    nombre: z.string().min(1),
    apellido: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
  });

  const parsed = schema.safeParse({ nombre, apellido, email, password });
  if (!parsed.success) return 'Datos inválidos.';

  try {
    // Check if user already exists
    const [existing]: [QueryResult, FieldPacket[]] = await pool.query(
      'SELECT usuario_id FROM usuarios WHERE usuario_email = ?',
      [email]
    );
    if ((existing as any[]).length > 0) return 'Este email ya está registrado.';

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate user id
    const userId = uuidv4();

    // Insert user
    await pool.query(
      `INSERT INTO usuarios (usuario_id, usuario_nombre, usuario_apellido, usuario_email, usuario_clave, status_valor)
       VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, 3)`,
      [userId, nombre, apellido, email, hashedPassword]
    );

    return undefined; // No error
  } catch (err) {
    console.error(err);
    return 'Ocurrió un error en el servidor.';
  }
}

export async function toggleFillingAvailability(sabor_cod: string) {
  try {
    await pool.query('CALL update_sabores_v1(?)', [sabor_cod]);
    revalidatePath('/dashboard/fillings'); // Refresh table
  } catch (error) {
    console.error('DB Error:', error);
    throw new Error('Failed to toggle availability.');
  }
}

export async function toggleDeliveryZoneStatus(id: number, currentValue: number) {
  try {
    const newValue = currentValue === 1 ? 2 : 1;
    await pool.query('UPDATE p_zonas SET status_valor = ?, actualizado = (NOW() - INTERVAL 240 MINUTE) WHERE zona_id = ?', [newValue, id]);
    revalidatePath('/dashboard/delivery'); // Refresh table
  } catch (error) {
    console.error('DB Error:', error);
    throw new Error('Failed to toggle status.');
  }
}

export async function toggleMenuStatus(id: number, currentValue: number) {
  try {
    const newValue = currentValue === 1 ? 2 : 1;
    await pool.query('UPDATE menu SET menu.status_valor = ?, actualizado = (NOW() - INTERVAL 240 MINUTE) WHERE menu_id = ?', [newValue, id]);
    revalidatePath('/dashboard/menu'); // Refresh table
  } catch (error) {
    console.error('DB Error:', error);
    throw new Error('Failed to toggle status.');
  }
}

export async function updateOrderStatus( formData: FormData){
  const orderNum = formData.get('orderNum') as string;
  const statusId = formData.get('statusId') as string;

  try {
    await pool.query('CALL update_ordenes(?, ?)', [orderNum, statusId])
  } catch (error) {
    console.error('Order Update Error:', error);
    throw new Error('Failed to update order status.');
  }
}

/**
 * Sends a password reset email using Outlook SMTP.
 * @param email Recipient's email
 * @param link  Password reset link
 */
export async function sendResetEmail(email: string, link: string) {
  try {
    // Create a reusable transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.office365.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // STARTTLS (false means TLS upgrade)
      auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASS!,
      },
      tls: {
        ciphers: "SSLv3",
      },
    });

    // Compose email
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER!,
      to: email,
      subject: "Restablece tu contraseña | Arepazo Admin",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #333;">
          <h2>Solicitud de restablecimiento de contraseña</h2>
          <p>Has solicitado restablecer la contraseña de tu cuenta. 
          Haz clic en el siguiente botón para establecer una nueva contraseña:</p>
          <p style="text-align: center; margin: 20px 0;">
            <a href="${link}"
               style="background-color: #177ccf; color: white; padding: 10px 20px;
                      text-decoration: none; border-radius: 6px; font-weight: bold;">
              Restablecer Contraseña
            </a>
          </p>
          <p>Si no solicitaste este cambio, ignora este correo.</p>
          <p style="font-size: 0.9em; color: #555;">Este enlace expirará en 30 minutos.</p>
        </div>
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Reset email sent to ${email}: ${info.messageId}`);
  } catch (error) {
    console.error("❌ Error sending password reset email:", error);
    throw new Error("Error al enviar el correo electrónico de restablecimiento.");
  }
}

export async function requestPasswordReset(
  _prev: string | undefined,
  formData: FormData
) {
  const schema = z.object({ email: z.string().email() });
  const parsed = schema.safeParse({ email: formData.get('email') });

  if (!parsed.success) return 'Email inválido.';

  const email = parsed.data.email.toLowerCase().trim();
  const userId = await getUserIdByEmail(email);

  // Always respond success (don’t leak which emails exist)
  if (!userId) return undefined;

  const { token, hash } = generateToken();
  await createPasswordReset(userId, hash, 30);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const link = `${baseUrl}/auth/reset-password?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;

  await sendResetEmail(email, link);
  return undefined;
}

export async function resetPassword(
  _prev: string | undefined,
  formData: FormData
) {
  const email = (formData.get('email') as string | undefined)?.trim();
  const token = formData.get('token') as string | undefined;
  const password = formData.get('password') as string | undefined;
  const confirm = formData.get('confirm') as string | undefined;

  if (!email || !token || !password || !confirm) return 'Datos incompletos.';
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
  if (password !== confirm) return 'Las contraseñas no coinciden.';

  const userIdUuid = await validateAndConsumeToken(email, token);
  if (!userIdUuid) return 'El enlace no es válido o ha expirado.';

  const hash = await bcrypt.hash(password, 10);
  await pool.query(
    'UPDATE usuarios SET usuario_clave = ? WHERE usuario_id = UUID_TO_BIN(?)',
    [hash, userIdUuid]
  );
  return undefined;
}