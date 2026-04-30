import { useRef, useState } from "react";

const BadForm = () => {
    // Изменение любого из полей приведет к ререндеру всей формы
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('');
    const [agree, setAgree] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    const renderCounter = useRef(0);
    renderCounter.current += 1;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const newErrors: Record<string, string> = {}

        // из-за того, что всё разбросано по разным стейтам валидация организвана неудобно. нельзя переиспользовать

        if (!firstName.trim()) newErrors.firstName = 'Имя обязательно'
        if (!lastName.trim()) newErrors.lastName = 'Фамилия обязательна'

        // пропустит ряд неподходящих почт (qwerty@, test@test)
        if (!email.includes('@')) {
            newErrors.email = 'Введите корректный email'
        }

        // ошибка о несовпадении паролей появится только после submit, что очень неудобно и замедляет заполнение формы
        if (password.length < 8) newErrors.password = 'Минимум 8 символов'
        if (password !== confirmPassword) newErrors.confirmPassword = 'Пароли не совпадают'
        if (!role) newErrors.role = 'Выберите роль'
        if (!agree) newErrors.agree = 'Примите условия'

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        // Имитируем запрос к серверу
        const fakeServerRequest = async () => {
            await new Promise(r => setTimeout(r, 800))
            // Сервер вернул ошибку (email занят)
            if (email.includes('taken@')) {
                // alert блокирует UI, нет стилизации, ошибка не привязана к полю.
                alert('Этот email уже занят!')
                return
            }
            alert('Регистрация успешна!')
        }

        // если не блокировать кнопку пользователь может нажать её несколько раз, сделав несколько запросов
        fakeServerRequest()
    }

    return (
        <div>
            <h2>2.1. «Плохая» форма — разберите проблемы</h2>
            <p>Ререндеры: {renderCounter.current}</p>
            <form className="form" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Имя:</label>
                    <input id="name" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />
                    {errors.firstName && <span>{errors.firstName}</span>}
                </div>

                <div>
                    <label htmlFor="lastname">Фамилия:</label>
                    <input id="lastname" type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
                    {errors.lastName && <span>{errors.lastName}</span>}
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                    {errors.email && <span>{errors.email}</span>}
                </div>

                <div>
                    <label htmlFor="password">Пароль: </label>
                    <input type="password" name="password" id="password" value={password} onChange={e => setPassword(e.target.value)} />
                    {errors.password && <span>{errors.password}</span>}
                </div>

                <div>
                    <label htmlFor="confirmPassword">Пароль: </label>
                    <input type="password" name="confirmPassword" id="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                    {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
                </div>

                <div>
                    <label htmlFor="role">Роль</label>
                    <select name="role" id="role" value={role} onChange={e => setRole(e.target.value)}>
                        <option value="">Выберите роль</option>
                        <option value="student">Студент</option>
                        <option value="teacher">Преподаватель</option>
                    </select>
                    {errors.role && <span>{errors.role}</span>}
                </div>

                <div>
                    <input type="checkbox" name="agree" id="agree" checked={agree} onChange={e => setAgree(e.target.checked)} />
                    <label htmlFor="agree">Принимаю условия</label>
                    {errors.agree && <span>{errors.agree}</span>}
                </div>

                <button type="submit">Зарегистрироваться</button>
            </form>
        </div>
    )
}

export default BadForm;