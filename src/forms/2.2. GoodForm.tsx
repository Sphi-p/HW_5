import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { schema, type FormData } from './schema'
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import "./styles.css"

async function fakeApi(data: FormData): Promise<void> {
    await new Promise(r => setTimeout(r, 1000))
    // Сервер возвращает ошибку если email уже занят
    if (data.email.includes('taken@')) {
        throw new Error('EMAIL_TAKEN')
    }
}

const GoodForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: 'onTouched',
    });

    const renderCount = useRef(0);
    renderCount.current += 1;

    const onSubmit = async (data: FormData) => {
        try {
            await fakeApi(data);
            reset();
           alert("Регистрация завершена успешно!");
        } catch {
            setError("email", { message: "Этот email уже занят" })
        }
    }

    return (
        <div>
            <h2>2.2. «Хорошая» форма — React Hook Form + Zod</h2>
            <p>Ререндеры: {renderCount.current}</p>
            <form className="form" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="name">Имя:</label>
                    <input
                        id="name"
                        type="text"
                        aria-invalid={!!errors.firstName}
                        aria-describedby="firstname-error"
                        {...register("firstName")}
                    />
                    {errors.firstName && <span id="firstname-error" role="alert">{errors.firstName.message}</span>}
                </div>

                <div>
                    <label htmlFor="lastname">Фамилия:</label>
                    <input
                        id="lastname"
                        type="text"
                        aria-invalid={!!errors.lastName}
                        aria-describedby="lastname-error"
                        {...register("lastName")}
                    />
                    {errors.lastName && <span id="lastname-error" role="alert">{errors.lastName.message}</span>}
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        aria-invalid={!!errors.email}
                        aria-describedby="email-error"
                        {...register("email")}
                    />
                    {errors.email && <span id="email-error" role="alert">{errors.email.message}</span>}
                </div>

                <div>
                    <label htmlFor="password">Пароль: </label>
                    <input
                        type="password"
                        id="password"
                        aria-invalid={!!errors.password}
                        aria-describedby="password-error"
                        {...register("password")}
                    />
                    {errors.password && <span id="password-error" role="alert">{errors.password.message}</span>}
                </div>

                <div>
                    <label htmlFor="confirmPassword">Пароль: </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        aria-invalid={!!errors.confirmPassword}
                        aria-describedby="confirmPassword-error"
                        {...register("confirmPassword")}
                    />
                    {errors.confirmPassword && <span id="confirmPassword-error" role="alert">{errors.confirmPassword.message}</span>}
                </div>

                <div>
                    <label htmlFor="role">Роль</label>
                    <select
                        id="role"
                        aria-invalid={!!errors.role}
                        aria-describedby="role-error"
                        {...register("role")}
                    >
                        <option value="">Выберите роль</option>
                        <option value="student">Студент</option>
                        <option value="teacher">Преподаватель</option>
                    </select>
                    {errors.role && <span id="role-error" role="alert">{errors.role.message}</span>}
                </div>

                <div>
                    <input
                        type="checkbox"
                        id="agree"
                        aria-invalid={!!errors.agree}
                        aria-describedby="agree-error"
                        {...register("agree")}
                    />
                    <label htmlFor="agree">Принимаю условия</label>
                    {errors.agree && <span id="agree-error" role="alert">{errors.agree.message}</span>}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Отправляем..." : "Зарегистрироваться"}
                </button>
            </form>
        </div>
    )
}

export default GoodForm;