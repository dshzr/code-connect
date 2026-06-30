import Image from "next/image"

import styles from "./avatar.module.css"

export const Avatar = ({name, imageSrc}) => {
    return (
        <div className={styles.avatar}>
            <Image src={imageSrc} alt={name} width={32} height={32} />
            <span>@{name}</span>
        </div>
    )
}