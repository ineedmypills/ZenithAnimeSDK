package com.pilldev.zenith.provider.model

import kotlinx.serialization.Serializable

@Serializable
public sealed interface CatalogFilter {
    val id: String
    val name: String

    @Serializable
    public data class Select(
        override val id: String,
        override val name: String,
        val options: List<String>,
        val defaultIndex: Int = 0,
    ) : CatalogFilter

    @Serializable
    public data class MultiSelect(
        override val id: String,
        override val name: String,
        val options: List<String>,
        val defaultSelected: List<String> = emptyList(),
    ) : CatalogFilter

    @Serializable
    public data class Text(
        override val id: String,
        override val name: String,
        val defaultValue: String = "",
    ) : CatalogFilter

    @Serializable
    public data class TriState(
        override val id: String,
        override val name: String,
        val defaultValue: Int = 0, // 0 = ignored, 1 = included, 2 = excluded
    ) : CatalogFilter

    @Serializable
    public data class Sort(
        override val id: String,
        override val name: String,
        val options: List<String>,
        val defaultIndex: Int = 0,
        val defaultAscending: Boolean = false,
    ) : CatalogFilter
}

@Serializable
public data class FilterGroup(
    val name: String,
    val filters: List<CatalogFilter> = emptyList(),
)
