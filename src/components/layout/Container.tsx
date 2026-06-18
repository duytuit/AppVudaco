import React from 'react'
import Layout, { ILayout } from './Layout'
import Header, { IHeader } from './Header'
type ContainerProps = ILayout & IHeader

export default function Container(props: ContainerProps) {
    const {
        children,
        forceInset,
        forceInsetBot,
        styleBot,
        style,
        isBack,
        disable,
        primary,
        bottomInset,
        ...headerProps
    } = props
    const layoutProp = {
        children,
        forceInset,
        forceInsetBot,
        styleBot,
        style,
        isBack,
        disable,
        primary: true,
        bottomInset
    }
    return (
        <Layout  {...layoutProp}>
            <Header leftBack={isBack} {...headerProps} />
            {children}
        </Layout>
    )
}
